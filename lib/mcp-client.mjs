import { refreshAccessToken, UPSTREAM_FETCH_HEADERS } from "./oauth.mjs";
import { validateOutboundUrl } from "./security.mjs";

function header(headers, name) {
  if (!headers) return "";
  if (typeof headers.get === "function") return headers.get(name) || headers.get(name.toLowerCase()) || "";
  const key = Object.keys(headers).find((k) => k.toLowerCase() === name.toLowerCase());
  return key ? headers[key] : "";
}

export function parseRpcBody(contentType, text) {
  const type = String(contentType || "");
  if (type.includes("text/event-stream")) {
    const messages = [];
    for (const line of String(text).split(/\r?\n/)) {
      if (!line.startsWith("data:")) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === "[DONE]") continue;
      try {
        messages.push(JSON.parse(payload));
      } catch {
        // ignore keep-alives
      }
    }
    return messages.find((m) => m && (m.result !== undefined || m.error)) || messages.at(-1) || null;
  }
  const trimmed = String(text || "").trim();
  if (!trimmed) return null;
  return JSON.parse(trimmed);
}

export async function mcpRpc(url, { method, params, id, sessionId, headers = {}, notification = false, timeoutMs = 25000 }) {
  await validateOutboundUrl(url);
  const body = notification
    ? { jsonrpc: "2.0", method, params: params || {} }
    : { jsonrpc: "2.0", id: id ?? 1, method, params: params || {} };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        ...UPSTREAM_FETCH_HEADERS,
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        "MCP-Protocol-Version": "2025-03-26",
        ...(sessionId ? { "Mcp-Session-Id": sessionId } : {}),
        ...headers,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (err) {
    if (err.name === "AbortError") throw new Error(`Request timed out: ${url}`);
    throw new Error(`Connection failed: ${err.message}`);
  } finally {
    clearTimeout(timer);
  }

  const text = await res.text();
  const nextSession = header(res.headers, "mcp-session-id") || sessionId || "";

  if (notification) {
    return { sessionId: nextSession, status: res.status, result: null };
  }

  let rpc;
  try {
    rpc = parseRpcBody(res.headers.get("content-type"), text);
  } catch {
    const err = new Error(`Non-JSON MCP response (${res.status}): ${text.slice(0, 180)}`);
    err.status = res.status;
    throw err;
  }

  if (!res.ok && !rpc) {
    const err = new Error(`HTTP ${res.status}: ${text.slice(0, 180)}`);
    err.status = res.status;
    throw err;
  }
  if (res.status === 401) {
    const err = new Error(rpc?.error?.message || rpc?.error_description || rpc?.error || "HTTP 401 Unauthorized");
    err.status = 401;
    throw err;
  }
  if (rpc?.error) {
    const msg = rpc.error.message || JSON.stringify(rpc.error);
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return { sessionId: nextSession, status: res.status, result: rpc?.result ?? rpc, raw: rpc };
}

async function resolveAuthHeaders(connector, { forceRefresh = false, onTokenUpdate } = {}) {
  const extra = {};
  if (connector.authType === "oauth" || connector.oauth?.accessToken) {
    const oauth = connector.oauth || {};
    const expiresAtMs = oauth.expiresAt ? Date.parse(oauth.expiresAt) : 0;
    const needsRefresh =
      forceRefresh ||
      !oauth.accessToken ||
      (expiresAtMs > 0 && expiresAtMs - Date.now() < 60_000);

    if (needsRefresh && oauth.refreshToken && oauth.tokenEndpoint && oauth.clientId) {
      await validateOutboundUrl(oauth.tokenEndpoint);
      const refreshed = await refreshAccessToken(oauth.tokenEndpoint, {
        refreshToken: oauth.refreshToken,
        clientId: oauth.clientId,
        clientSecret: oauth.clientSecret || undefined,
      });
      const ttl = Number(refreshed.expires_in) || 3600;
      const nextOAuth = {
        ...oauth,
        accessToken: refreshed.access_token,
        refreshToken: refreshed.refresh_token || oauth.refreshToken,
        expiresAt: new Date(Date.now() + ttl * 1000).toISOString(),
        scope: refreshed.scope || oauth.scope || "",
      };
      connector.oauth = nextOAuth;
      if (typeof onTokenUpdate === "function") {
        await onTokenUpdate(connector.id, nextOAuth);
      }
      extra.Authorization = `Bearer ${nextOAuth.accessToken}`;
      return extra;
    }

    if (!oauth.accessToken) {
      throw new Error("OAuth not connected — click 'Connect OAuth' in the dashboard");
    }
    extra.Authorization = `Bearer ${oauth.accessToken}`;
    return extra;
  }

  if (connector.authHeader && connector.authValue) {
    extra[connector.authHeader] = connector.authValue;
  }
  return extra;
}

export async function openBackend(connector, timeoutMs = 20000, options = {}) {
  const extra = await resolveAuthHeaders(connector, options);
  const init = await mcpRpc(connector.url, {
    method: "initialize",
    timeoutMs,
    headers: extra,
    params: {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "mcp-hub", version: "1.0.0" },
    },
  });
  await mcpRpc(connector.url, {
    method: "notifications/initialized",
    notification: true,
    sessionId: init.sessionId,
    headers: extra,
    timeoutMs: Math.min(timeoutMs, 8000),
  }).catch(() => {});
  return { sessionId: init.sessionId, headers: extra, info: init.result };
}

async function withOAuthRetry(connector, options, fn) {
  try {
    return await fn(false);
  } catch (err) {
    if (
      err?.status === 401 &&
      (connector.authType === "oauth" || connector.oauth?.accessToken) &&
      connector.oauth?.refreshToken
    ) {
      return await fn(true);
    }
    throw err;
  }
}

export async function listBackendTools(connector, timeoutMs = 20000, options = {}) {
  return withOAuthRetry(connector, options, async (forceRefresh) => {
    const opened = await openBackend(connector, timeoutMs, { ...options, forceRefresh });
    const listed = await mcpRpc(connector.url, {
      method: "tools/list",
      sessionId: opened.sessionId,
      headers: opened.headers,
      timeoutMs,
    });
    return {
      tools: listed.result?.tools || [],
      serverInfo: opened.info?.serverInfo || null,
    };
  });
}

export async function callBackendTool(connector, name, args, timeoutMs = 120000, options = {}) {
  return withOAuthRetry(connector, options, async (forceRefresh) => {
    const opened = await openBackend(connector, 20000, { ...options, forceRefresh });
    const called = await mcpRpc(connector.url, {
      method: "tools/call",
      sessionId: opened.sessionId,
      headers: opened.headers,
      timeoutMs,
      params: { name, arguments: args || {} },
    });
    return called.result;
  });
}
