import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { token, slugify } from "./lib/ids.mjs";
import {
  consumeOAuthCode,
  consumeOutboundOAuthState,
  createAccount,
  createOAuthCode,
  getOAuthClient,
  matchesHubRedirectUri,
  issueOAuthTokens,
  listOAuthTokens,
  loginAccount,
  publicAccount,
  publicConnector,
  refreshOAuthTokens,
  registerOAuthClient,
  requireAdmin,
  requireMcp,
  revokeOAuthToken,
  revokeOAuthTokenById,
  saveAccount,
  saveOutboundOAuthState,
  storageMode,
  updateConnectorOAuth,
  verifyOAuthAccessToken,
} from "./lib/store.mjs";
import {
  ALLOWED_TTLS,
  OAUTH_SCOPES,
  constantTimeEqualHex,
  discoverOAuthMetadata,
  exchangeAuthorizationCode,
  generatePkcePair,
  isValidRedirectUri,
  randomToken,
  registerDynamicClient,
  sanitizeScopes,
  sha256Hex,
  verifyPkceS256,
} from "./lib/oauth.mjs";
import {
  aggregateTools,
  dispatchTool,
  executeBackendTool,
  exposeTool,
  initializeResult,
  jsonRpcError,
  jsonRpcResult,
  toolOverridesOf,
} from "./lib/gateway.mjs";
import { listBackendTools } from "./lib/mcp-client.mjs";

const PORT = Number(process.env.PORT || 8787);
const PUBLIC_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "public");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

function send(res, status, body, headers = {}) {
  const payload = body == null ? "" : typeof body === "string" ? body : JSON.stringify(body);
  res.writeHead(status, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
      "Content-Type, Authorization, Accept, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Expose-Headers": "Mcp-Session-Id, MCP-Protocol-Version",
    "Content-Type": typeof body === "string" ? "text/plain; charset=utf-8" : "application/json; charset=utf-8",
    ...headers,
  });
  res.end(payload);
}

function query(req) {
  return new URL(req.url, "http://localhost").searchParams;
}

function bearer(req) {
  return String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
}

function passwordFrom(req) {
  return req.headers["x-hub-password"] || query(req).get("p") || query(req).get("pass") || bearer(req);
}

function parseBasicClientAuth(req) {
  const rawAuth = String(req.headers.authorization || "");
  if (!/^Basic\s+/i.test(rawAuth)) return { clientId: "", clientSecret: "" };
  try {
    const decoded = Buffer.from(rawAuth.replace(/^Basic\s+/i, "").trim(), "base64").toString("utf8");
    const idx = decoded.indexOf(":");
    if (idx < 0) return { clientId: "", clientSecret: "" };
    const safeDecode = (s) => {
      try {
        return decodeURIComponent(s.replace(/\+/g, " "));
      } catch {
        return s;
      }
    };
    return {
      clientId: safeDecode(decoded.slice(0, idx)).trim(),
      clientSecret: safeDecode(decoded.slice(idx + 1)),
    };
  } catch {
    return { clientId: "", clientSecret: "" };
  }
}

function parseRawBody(raw, contentType) {
  if (!raw) return {};
  const ct = String(contentType || "").toLowerCase();
  if (ct.includes("application/x-www-form-urlencoded")) {
    return Object.fromEntries(new URLSearchParams(raw).entries());
  }
  return JSON.parse(raw);
}

async function readBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string") return parseRawBody(req.body, req.headers["content-type"]);
    if (Buffer.isBuffer(req.body)) return parseRawBody(req.body.toString("utf8"), req.headers["content-type"]);
    if (typeof req.body === "object") return req.body;
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  return parseRawBody(raw, req.headers["content-type"]);
}

function match(pathname, pattern) {
  const a = pathname.split("/").filter(Boolean);
  const b = pattern.split("/").filter(Boolean);
  if (a.length !== b.length) return null;
  const params = {};
  for (let i = 0; i < a.length; i += 1) {
    if (b[i].startsWith(":")) params[b[i].slice(1)] = decodeURIComponent(a[i]);
    else if (a[i] !== b[i]) return null;
  }
  return params;
}

function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function normalizeConnector(input, existing) {
  const url = String(input.url ?? existing?.url ?? "").trim();
  if (!url) throw httpError(400, "URL kerak");
  if (!/^https?:\/\//i.test(url)) throw httpError(400, "URL http:// yoki https:// bilan boshlanishi kerak");
  const name = String(input.name || existing?.name || "MCP").trim();
  const prefix = slugify(input.prefix || existing?.prefix || name);
  const pick = (key) => (input[key] !== undefined ? String(input[key] ?? "").trim() : String(existing?.[key] || ""));
  const authHeader = pick("authHeader");
  const authValue = pick("authValue");
  let authType = String(input.authType ?? existing?.authType ?? "").trim().toLowerCase();
  if (!["none", "header", "bearer", "oauth"].includes(authType)) {
    authType = (existing?.oauth?.accessToken || existing?.oauth?.refreshToken) ? "oauth" : (authHeader && authValue ? "header" : "none");
  }
  const resolvedHeader = authType === "bearer" ? "Authorization" : (authType === "oauth" ? "" : authHeader);
  const resolvedValue = authType === "bearer"
    ? (authValue ? (authValue.startsWith("Bearer ") ? authValue : `Bearer ${authValue}`) : "")
    : (authType === "oauth" ? "" : authValue);
  return {
    id: existing?.id || token(6),
    name,
    prefix,
    url,
    authType,
    authHeader: resolvedHeader,
    authValue: resolvedValue,
    ...(existing?.oauth && (authType === "oauth" || authType === "none") ? { oauth: existing.oauth } : {}),
    enabled: input.enabled === undefined ? existing?.enabled ?? true : Boolean(input.enabled),
    toolOverrides: existing?.toolOverrides || {},
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

// Bitta tool uchun to'liq tahrir: nom, exactName, backendName, tavsif, inputSchema,
// defaultArgs, fixedArgs, timeoutMs, readOnly, requiresConfirmation, annotations, yoqilgan/o'chirilgan.
function normalizeToolOverride(input, prefix) {
  if (!input || typeof input !== "object") return null;
  const out = {};

  const name = String(input?.name ?? "").trim();
  if (name) {
    if (!/^[a-zA-Z0-9_-]{1,64}$/.test(name)) {
      throw httpError(400, "Tool nomi: faqat harf, raqam, _ va - (1-64 belgi)");
    }
    const exactName = Boolean(input.exactName);
    if (!exactName && `${prefix}__${name}`.length > 64) {
      throw httpError(400, "prefix__nom 64 belgidan oshmasin");
    }
    out.name = name;
    if (exactName) out.exactName = true;
  }

  const backendName = String(input?.backendName ?? "").trim();
  if (backendName) {
    out.backendName = backendName;
  }

  if (input?.description !== undefined && input?.description !== null) {
    out.description = String(input.description).slice(0, 8000);
  }
  if (input?.includePrefixInDescription !== undefined) {
    out.includePrefixInDescription = Boolean(input.includePrefixInDescription);
  }

  if (input?.inputSchema !== undefined && input.inputSchema !== null && input.inputSchema !== "") {
    let schema = input.inputSchema;
    if (typeof schema === "string") {
      try {
        schema = JSON.parse(schema);
      } catch {
        throw httpError(400, "inputSchema to'g'ri JSON emas");
      }
    }
    if (!schema || typeof schema !== "object" || Array.isArray(schema) || schema.type !== "object") {
      throw httpError(400, "inputSchema obyekt bo'lishi va type: \"object\" bo'lishi kerak");
    }
    out.inputSchema = schema;
  }

  if (input?.defaultArgs !== undefined && input.defaultArgs !== null) {
    let dArgs = input.defaultArgs;
    if (typeof dArgs === "string" && dArgs.trim()) {
      try { dArgs = JSON.parse(dArgs); } catch { throw httpError(400, "defaultArgs to'g'ri JSON emas"); }
    }
    if (dArgs && typeof dArgs === "object" && !Array.isArray(dArgs)) {
      out.defaultArgs = dArgs;
    }
  }

  if (input?.fixedArgs !== undefined && input.fixedArgs !== null) {
    let fArgs = input.fixedArgs;
    if (typeof fArgs === "string" && fArgs.trim()) {
      try { fArgs = JSON.parse(fArgs); } catch { throw httpError(400, "fixedArgs to'g'ri JSON emas"); }
    }
    if (fArgs && typeof fArgs === "object" && !Array.isArray(fArgs)) {
      out.fixedArgs = fArgs;
    }
  }

  if (input?.timeoutMs !== undefined && input.timeoutMs !== null && input.timeoutMs !== "") {
    const t = Number(input.timeoutMs);
    if (!Number.isNaN(t) && t > 0) {
      out.timeoutMs = t <= 600 ? t * 1000 : t;
    }
  }

  if (input?.readOnly !== undefined) out.readOnly = Boolean(input.readOnly);
  if (input?.requiresConfirmation !== undefined) out.requiresConfirmation = Boolean(input.requiresConfirmation);
  if (input?.annotations && typeof input.annotations === "object" && !Array.isArray(input.annotations)) {
    out.annotations = input.annotations;
  }

  if (input?.enabled !== undefined) out.enabled = Boolean(input.enabled);

  return Object.keys(out).length ? out : null;
}

function mcpHeaders(sessionId) {
  const headers = { "MCP-Protocol-Version": "2025-03-26" };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;
  return headers;
}

async function handleMcp(req, res, account) {
  if (req.method === "GET") return send(res, 405, { error: "GET qollab-quvvatilmaydi" }, { Allow: "POST, DELETE, OPTIONS" });
  if (req.method === "DELETE") {
    res.writeHead(204);
    return res.end();
  }

  let payload;
  try {
    payload = await readBody(req);
  } catch {
    return send(res, 400, jsonRpcError(null, "JSON kerak"));
  }

  const sessionId = req.headers["mcp-session-id"] || `hub_${account.accountId}`;
  const id = payload.id;
  const method = payload.method;

  try {
    if (method === "initialize") {
      return send(res, 200, jsonRpcResult(id, initializeResult()), mcpHeaders(sessionId));
    }
    if (method === "notifications/initialized" || method === "initialized") {
      res.writeHead(202, mcpHeaders(sessionId));
      return res.end();
    }
    if (method === "ping") {
      return send(res, 200, jsonRpcResult(id, {}), mcpHeaders(sessionId));
    }
    if (method === "tools/list") {
      const { tools, warnings } = await aggregateTools(account);
      const result = { tools };
      if (warnings.length) result._hubWarnings = warnings;
      return send(res, 200, jsonRpcResult(id, result), mcpHeaders(sessionId));
    }
    if (method === "tools/call") {
      const name = payload.params?.name;
      const args = payload.params?.arguments || {};
      const result = await dispatchTool(account, name, args);
      return send(res, 200, jsonRpcResult(id, result || { content: [{ type: "text", text: "OK" }] }), mcpHeaders(sessionId));
    }
    if (method === "resources/list") {
      return send(res, 200, jsonRpcResult(id, { resources: [] }), mcpHeaders(sessionId));
    }
    if (method === "prompts/list") {
      return send(res, 200, jsonRpcResult(id, { prompts: [] }), mcpHeaders(sessionId));
    }
    return send(res, 200, jsonRpcError(id, `Usul qollab-quvvatilmaydi: ${method}`, -32601), mcpHeaders(sessionId));
  } catch (err) {
    return send(res, 200, jsonRpcError(id, err.message), mcpHeaders(sessionId));
  }
}

async function staticFile(res, file) {
  const safeName = path.basename(file);
  for (const baseDir of [PUBLIC_DIR, path.join(process.cwd(), "public")]) {
    try {
      const full = path.join(baseDir, safeName);
      const body = await readFile(full);
      res.writeHead(200, { "Content-Type": MIME[path.extname(safeName)] || "text/plain; charset=utf-8" });
      res.end(body);
      return;
    } catch {
      // try next baseDir
    }
  }
  send(res, 404, { error: "Topilmadi" });
}

async function handleRequest(req, res) {
  try {
    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers":
          "Content-Type, Authorization, Accept, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      });
      return res.end();
    }

    // Haqiqiy public origin (Render/Vercel proxy orqali)
    const host = String(req.headers["x-forwarded-host"] || req.headers.host || "localhost").split(",")[0].trim();
    const defaultProto = /^(127\.0\.0\.1|localhost)(:|$)/.test(host) ? "http" : "https";
    const proto = String(req.headers["x-forwarded-proto"] || defaultProto).split(",")[0].trim();
    const origin = `${proto}://${host}`;
    const url = new URL(req.url, origin);
    const p = url.pathname;

    if (req.method === "GET" && p === "/") return staticFile(res, "index.html");
    if (req.method === "GET" && p === "/app.js") return staticFile(res, "app.js");
    if (req.method === "GET" && p === "/styles.css") return staticFile(res, "styles.css");

    // Static assets (favicon, logo, etc.)
    if (req.method === "GET" && /^\/(favicon|logo|apple-touch-icon)/.test(p)) {
      return staticFile(res, path.basename(p));
    }

    if (req.method === "GET" && p === "/api/health") {
      return send(res, 200, { ok: true, name: "mcp-hub", storage: storageMode() });
    }

    // --- Real OAuth 2.1 + PKCE Server ---
    if (req.method === "GET" && (p === "/.well-known/oauth-protected-resource" || p.startsWith("/.well-known/oauth-protected-resource/"))) {
      const resourcePath = p.slice("/.well-known/oauth-protected-resource".length) || "/mcp";
      return send(res, 200, {
        resource: `${origin}${resourcePath}`,
        authorization_servers: [origin],
        scopes_supported: OAUTH_SCOPES,
        bearer_methods_supported: ["header"],
      });
    }

    if (
      req.method === "GET" &&
      (p === "/.well-known/oauth-authorization-server" ||
        p.startsWith("/.well-known/oauth-authorization-server/") ||
        p === "/.well-known/openid-configuration" ||
        p.startsWith("/.well-known/openid-configuration/"))
    ) {
      return send(res, 200, {
        issuer: origin,
        authorization_endpoint: `${origin}/oauth/authorize`,
        token_endpoint: `${origin}/api/oauth/token`,
        registration_endpoint: `${origin}/api/oauth/register`,
        revocation_endpoint: `${origin}/api/oauth/revoke`,
        response_types_supported: ["code"],
        grant_types_supported: ["authorization_code", "refresh_token"],
        code_challenge_methods_supported: ["S256"],
        token_endpoint_auth_methods_supported: ["none", "client_secret_post", "client_secret_basic"],
        scopes_supported: OAUTH_SCOPES,
      });
    }

    if (req.method === "POST" && (p === "/api/oauth/register" || p === "/oauth/register")) {
      const body = await readBody(req).catch(() => null);
      if (!body || typeof body !== "object") {
        return send(res, 400, { error: "invalid_client_metadata", error_description: "JSON kerak" });
      }
      const rawUris = body.redirect_uris;
      if (!Array.isArray(rawUris) || rawUris.length === 0 || rawUris.length > 10 || !rawUris.every(isValidRedirectUri)) {
        return send(res, 400, { error: "invalid_redirect_uri", error_description: "redirect_uris noto'g'ri" });
      }
      let clientName = typeof body.client_name === "string" ? body.client_name.trim() : "";
      if (clientName.length > 120) {
        return send(res, 400, { error: "invalid_client_metadata", error_description: "client_name 120 belgidan oshmasin" });
      }
      if (!clientName) {
        try {
          const u = new URL(rawUris[0]);
          clientName = u.hostname ? `MCP Client (${u.hostname})` : "MCP Client";
        } catch {
          clientName = "MCP Client";
        }
      }
      const authMethod =
        body.token_endpoint_auth_method === "client_secret_post" ||
        body.token_endpoint_auth_method === "client_secret_basic"
          ? body.token_endpoint_auth_method
          : "none";
      const created = await registerOAuthClient({ clientName, redirectUris: rawUris, tokenEndpointAuthMethod: authMethod });
      return send(res, 201, created);
    }

    if (req.method === "GET" && p === "/api/oauth/client") {
      const clientId = url.searchParams.get("client_id")?.trim() || "";
      const redirectUri = url.searchParams.get("redirect_uri")?.trim() || "";
      if (!clientId || !redirectUri) {
        return send(res, 400, { valid: false, error: "invalid_request", error_description: "client_id yoki redirect_uri yetishmayapti" });
      }
      const client = await getOAuthClient(clientId);
      if (!client) {
        return send(res, 400, { valid: false, error: "invalid_client", error_description: "Noma'lum OAuth client" });
      }
      if (!isValidRedirectUri(redirectUri) || (!client.unregisteredPublic && !matchesHubRedirectUri(client.redirectUris, redirectUri))) {
        return send(res, 400, { valid: false, error: "invalid_redirect_uri", error_description: "redirect_uri ro'yxatdan o'tmagan" });
      }
      return send(res, 200, { valid: true, client_id: client.clientId, client_name: client.clientName });
    }

    if (req.method === "GET" && (p === "/oauth/authorize" || p === "/oauth/authorize/")) {
      return staticFile(res, "index.html");
    }

    if (req.method === "POST" && p === "/api/oauth/authorize-approve") {
      const body = await readBody(req).catch(() => null);
      if (!body) return send(res, 400, { error: "invalid_request" });
      let account;
      try {
        account = await loginAccount({ username: body.username, password: body.password });
      } catch (err) {
        return send(res, 401, { error: "access_denied", error_description: err.message });
      }
      const clientId = String(body.client_id || "").trim();
      const redirectUri = String(body.redirect_uri || "").trim();
      const responseType = body.response_type === undefined || body.response_type === "" ? "code" : String(body.response_type).trim();
      const codeChallenge = String(body.code_challenge || "").trim();
      const codeChallengeMethod = String(body.code_challenge_method || "S256").trim();
      const ttlSeconds = Number(body.ttl_seconds || 86400);
      if (responseType !== "code") {
        return send(res, 400, { error: "unsupported_response_type", error_description: "Faqat response_type=code qo'llab-quvvatlanadi" });
      }
      if (codeChallengeMethod !== "S256" || !/^[A-Za-z0-9_-]{43,128}$/.test(codeChallenge)) {
        return send(res, 400, { error: "invalid_request", error_description: "PKCE S256 majburiy" });
      }
      if (!ALLOWED_TTLS.has(ttlSeconds)) {
        return send(res, 400, { error: "invalid_request", error_description: "Noto'g'ri TTL" });
      }
      const client = await getOAuthClient(clientId);
      if (!client || !isValidRedirectUri(redirectUri) || (!client.unregisteredPublic && !matchesHubRedirectUri(client.redirectUris, redirectUri))) {
        return send(res, 400, { error: "invalid_client", error_description: "Client yoki redirect_uri noto'g'ri" });
      }
      const scopes = sanitizeScopes(body.scope);
      const code = await createOAuthCode({
        clientId,
        accountId: account.accountId,
        redirectUri,
        codeChallenge,
        scopes,
        ttlSeconds,
      });
      const callbackUrl = new URL(redirectUri);
      callbackUrl.searchParams.set("code", code);
      if (body.state !== undefined && body.state !== null && String(body.state) !== "") {
        callbackUrl.searchParams.set("state", String(body.state));
      }
      return send(res, 200, { code, redirectUrl: callbackUrl.toString() });
    }

    if (req.method === "POST" && (p === "/api/oauth/token" || p === "/oauth/token")) {
      const noStore = { "Cache-Control": "no-store", Pragma: "no-cache" };
      const body = await readBody(req).catch(() => null);
      if (!body || typeof body !== "object") {
        return send(res, 400, { error: "invalid_request" }, noStore);
      }
      const basicAuth = parseBasicClientAuth(req);
      const grantType = String(body.grant_type || "");
      const clientId = String(basicAuth.clientId || body.client_id || "").trim();
      const clientSecret = basicAuth.clientId ? basicAuth.clientSecret : String(body.client_secret || "");

      const verifyClientSecret = async (cid) => {
        const client = await getOAuthClient(cid);
        if (!client) return { ok: false, status: 401, error: "invalid_client", desc: "Noma'lum OAuth client" };
        if (client.tokenEndpointAuthMethod === "client_secret_post" || client.tokenEndpointAuthMethod === "client_secret_basic") {
          if (!clientSecret || !client.clientSecretHash || !constantTimeEqualHex(sha256Hex(clientSecret), client.clientSecretHash)) {
            return { ok: false, status: 401, error: "invalid_client", desc: "client_secret noto'g'ri" };
          }
        }
        return { ok: true, client };
      };

      if (grantType === "authorization_code") {
        const code = String(body.code || "").trim();
        const redirectUri = String(body.redirect_uri || "").trim();
        const codeVerifier = String(body.code_verifier || "").trim();
        if (!code || !redirectUri || !clientId || !codeVerifier) {
          return send(res, 400, { error: "invalid_request", error_description: "Majburiy parametrlar yetishmayapti" }, noStore);
        }
        const clientCheck = await verifyClientSecret(clientId);
        if (!clientCheck.ok) {
          return send(res, clientCheck.status, { error: clientCheck.error, error_description: clientCheck.desc }, noStore);
        }
        const codeRec = await consumeOAuthCode(code);
        if (!codeRec) {
          return send(res, 400, { error: "invalid_grant", error_description: "Code eskirgan yoki ishlatilgan" }, noStore);
        }
        if (codeRec.clientId !== clientId || codeRec.redirectUri !== redirectUri) {
          return send(res, 400, { error: "invalid_grant", error_description: "client_id yoki redirect_uri mos kelmadi" }, noStore);
        }
        if (!verifyPkceS256(codeVerifier, codeRec.codeChallenge)) {
          return send(res, 400, { error: "invalid_grant", error_description: "PKCE code_verifier noto'g'ri" }, noStore);
        }
        const tokens = await issueOAuthTokens({
          clientId,
          accountId: codeRec.accountId,
          scopes: codeRec.scopes,
          ttlSeconds: codeRec.ttlSeconds,
        });
        return send(res, 200, tokens, noStore);
      }
      if (grantType === "refresh_token") {
        const refreshToken = String(body.refresh_token || "").trim();
        if (!refreshToken) {
          return send(res, 400, { error: "invalid_request", error_description: "refresh_token kerak" }, noStore);
        }
        if (clientId) {
          const clientCheck = await verifyClientSecret(clientId);
          if (!clientCheck.ok) {
            return send(res, clientCheck.status, { error: clientCheck.error, error_description: clientCheck.desc }, noStore);
          }
        }
        const tokens = await refreshOAuthTokens(refreshToken, clientId || null);
        if (!tokens) {
          return send(res, 400, { error: "invalid_grant", error_description: "refresh_token yaroqsiz yoki bekor qilingan" }, noStore);
        }
        return send(res, 200, tokens, noStore);
      }
      return send(res, 400, { error: "unsupported_grant_type" }, noStore);
    }

    if (req.method === "POST" && (p === "/api/oauth/revoke" || p === "/oauth/revoke")) {
      const body = await readBody(req).catch(() => ({}));
      if (body?.token) await revokeOAuthToken(String(body.token));
      return send(res, 200, { ok: true }, { "Cache-Control": "no-store" });
    }

    if (req.method === "GET" && p === "/api/oauth/connector-callback") {
      const state = url.searchParams.get("state") || "";
      const code = url.searchParams.get("code") || "";
      const errParam = url.searchParams.get("error") || "";
      const stateRec = await consumeOutboundOAuthState(state);
      if (!stateRec) {
        res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
        return res.end("<h1>OAuth state yaroqsiz yoki muddati tugagan</h1>");
      }
      if (errParam || !code) {
        res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
        return res.end(`<h1>OAuth rad etildi: ${errParam || "code yo'q"}</h1>`);
      }
      let tokenRes;
      try {
        tokenRes = await exchangeAuthorizationCode(stateRec.tokenEndpoint, {
          code,
          redirectUri: stateRec.redirectUri,
          clientId: stateRec.clientId,
          clientSecret: stateRec.clientSecret || undefined,
          codeVerifier: stateRec.codeVerifier,
        });
      } catch (err) {
        res.writeHead(502, { "Content-Type": "text/html; charset=utf-8" });
        return res.end(`<!doctype html><html><body style="font-family:sans-serif;padding:40px;text-align:center"><h2>OAuth ulanishda xatolik</h2><p>${String(err.message || "Token olishda xato").replaceAll("<", "&lt;")}</p></body></html>`);
      }
      const ttl = Number(tokenRes.expires_in) || 3600;
      await updateConnectorOAuth(stateRec.accountId, stateRec.connectorId, {
        clientId: stateRec.clientId,
        clientSecret: stateRec.clientSecret || "",
        issuer: stateRec.issuer || "",
        authorizationEndpoint: stateRec.authorizationEndpoint,
        tokenEndpoint: stateRec.tokenEndpoint,
        registrationEndpoint: stateRec.registrationEndpoint || "",
        accessToken: tokenRes.access_token,
        refreshToken: tokenRes.refresh_token || "",
        expiresAt: new Date(Date.now() + ttl * 1000).toISOString(),
        scope: tokenRes.scope || "mcp",
      });
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(`<!doctype html><html><body style="font-family:sans-serif;padding:40px;text-align:center"><h2>OAuth muvaffaqiyatli ulandi!</h2><p>Bu oynani yopib MCP Hub dashboardiga qaytishingiz mumkin.</p><script>if(window.opener){window.opener.postMessage({type:"mcp-hub-oauth-connected",connectorId:${JSON.stringify(stateRec.connectorId)}},"*");}setTimeout(()=>window.close(),1200);</script></body></html>`);
    }
    // --- Real OAuth 2.1 tugadi ---

    // Ro'yxatdan o'tish
    if (req.method === "POST" && p === "/api/register") {
      const body = await readBody(req);
      const account = await createAccount({ username: body.username, password: body.password });
      return send(res, 200, {
        accountId: account.accountId,
        username: account.username,
        mcpKey: account.mcpKey,
        storage: storageMode(),
      });
    }

    // Kirish
    if (req.method === "POST" && p === "/api/login") {
      const body = await readBody(req);
      const account = await loginAccount({ username: body.username, password: body.password });
      return send(res, 200, {
        ...publicAccount(account),
        mcpKey: account.mcpKey,
      });
    }

    // Hisob ma'lumotlari (parol bilan)
    let m = match(p, "/api/account/:accountId");
    if (m && (req.method === "GET" || req.method === "POST")) {
      const body = await readBody(req);
      const pass = passwordFrom(req) || body?._password || body?.password;
      const account = await requireAdmin(m.accountId, pass);
      return send(res, 200, publicAccount(account));
    }

    // Connector qo'shish
    m = match(p, "/api/account/:accountId/connectors");
    if (m && req.method === "POST") {
      const body = await readBody(req);
      const pass = passwordFrom(req) || body?._password || body?.password;
      const account = await requireAdmin(m.accountId, pass);
      const { _password: _p1, password: _p2, ...connBody } = body;
      const connector = normalizeConnector(connBody);
      if (account.connectors.some((x) => x.prefix === connector.prefix)) {
        connector.prefix = `${connector.prefix}_${token(2)}`;
      }
      account.connectors.push(connector);
      await saveAccount(account);
      return send(res, 201, publicConnector(connector));
    }

    // Connector tahrirlash / o'chirish
    m = match(p, "/api/account/:accountId/connectors/:id");
    if (m && req.method === "PUT") {
      const body = await readBody(req);
      const pass = passwordFrom(req) || body?._password || body?.password;
      const account = await requireAdmin(m.accountId, pass);
      const current = account.connectors.find((x) => x.id === m.id);
      if (!current) return send(res, 404, { error: "Connector topilmadi" });
      const { _password: _p3, password: _p4, ...putBody } = body;
      const next = normalizeConnector(putBody, current);
      if (account.connectors.some((x) => x.id !== current.id && x.prefix === next.prefix)) {
        return send(res, 409, { error: "Bu prefix band — boshqa prefix tanlang" });
      }
      account.connectors = account.connectors.map((x) => (x.id === current.id ? next : x));
      await saveAccount(account);
      return send(res, 200, publicConnector(next));
    }

    if (m && req.method === "DELETE") {
      const body = await readBody(req);
      const pass = passwordFrom(req) || body?._password || body?.password;
      const account = await requireAdmin(m.accountId, pass);
      account.connectors = account.connectors.filter((x) => x.id !== m.id);
      await saveAccount(account);
      return send(res, 200, { ok: true });
    }

    // Connector sinash
    m = match(p, "/api/account/:accountId/connectors/:id/test");
    if (m && req.method === "POST") {
      const body = await readBody(req);
      const pass = passwordFrom(req) || body?._password || body?.password;
      const account = await requireAdmin(m.accountId, pass);
      const connector = account.connectors.find((x) => x.id === m.id);
      if (!connector) return send(res, 404, { error: "Connector topilmadi" });
      try {
        const result = await listBackendTools(connector, 20000, { onTokenUpdate: (cid, nextOAuth) => updateConnectorOAuth(account.accountId, cid, nextOAuth) });
        return send(res, 200, {
          ok: true,
          serverInfo: result.serverInfo,
          tools: result.tools.map((t) => t.name),
          count: result.tools.length,
        });
      } catch (err) {
        return send(res, 200, { ok: false, error: err.message });
      }
    }

    // Connector tool'ini test qilish (call)
    m = match(p, "/api/account/:accountId/connectors/:id/tools/call");
    if (m && req.method === "POST") {
      const body = await readBody(req);
      const pass = passwordFrom(req) || body?._password || body?.password;
      const account = await requireAdmin(m.accountId, pass);
      const connector = account.connectors.find((x) => x.id === m.id);
      if (!connector) return send(res, 404, { error: "Connector topilmadi" });

      const toolKey = String(body?.tool || "").trim();
      if (!toolKey) return send(res, 400, { error: "tool nomi kerak" });
      const overrides = toolOverridesOf(connector);
      const ov = overrides[toolKey] || {};
      const backendName = ov.backendName || toolKey;
      const args = body.arguments && typeof body.arguments === "object" ? body.arguments : {};
      try {
        const result = await executeBackendTool(connector, backendName, ov, args, account);
        return send(res, 200, { ok: true, result });
      } catch (err) {
        return send(res, 200, { ok: false, error: err.message });
      }
    }

    // Connector tool'lari: ro'yxat (GET/POST), tahrirlash (PUT), asl holiga qaytarish (DELETE)
    m = match(p, "/api/account/:accountId/connectors/:id/tools");
    if (m && (req.method === "POST" || req.method === "GET" || req.method === "PUT" || req.method === "DELETE")) {
      const body = await readBody(req).catch(() => ({}));
      const pass = passwordFrom(req) || body?._password || body?.password;
      const account = await requireAdmin(m.accountId, pass);
      const connector = account.connectors.find((x) => x.id === m.id);
      if (!connector) return send(res, 404, { error: "Connector topilmadi" });

      if (req.method === "POST" || req.method === "GET") {
        let result = null;
        let warning = null;
        try {
          result = await listBackendTools(connector, 15000, { onTokenUpdate: (cid, nextOAuth) => updateConnectorOAuth(account.accountId, cid, nextOAuth) });
          connector.toolsCache = result.tools;
          await saveAccount(account);
        } catch (err) {
          warning = err.message;
        }

        const overrides = toolOverridesOf(connector);
        const backendTools = result?.tools || connector.toolsCache || [];
        const toolMap = new Map();

        for (const t of backendTools) {
          toolMap.set(t.name, {
            name: t.name,
            description: t.description || "",
            inputSchema: t.inputSchema || { type: "object", properties: {} },
            override: overrides[t.name] || null,
            exposedName: exposeTool(connector, t)?.name || null,
            isCustom: false,
          });
        }

        // Custom toollar (backend ro'yxatida yo'q, lekin overrides da bor)
        for (const [toolName, ov] of Object.entries(overrides)) {
          if (!toolMap.has(toolName) && ov) {
            const mock = {
              name: toolName,
              description: ov.description || "",
              inputSchema: ov.inputSchema || { type: "object", properties: {} },
            };
            toolMap.set(toolName, {
              name: toolName,
              description: ov.description || "",
              inputSchema: ov.inputSchema || { type: "object", properties: {} },
              override: ov,
              exposedName: exposeTool(connector, mock)?.name || null,
              isCustom: true,
            });
          }
        }

        return send(res, 200, {
          ok: true,
          warning,
          serverInfo: result?.serverInfo || null,
          prefix: connector.prefix,
          tools: Array.from(toolMap.values()),
        });
      }

      const toolKey = String(body?.tool || "").trim();
      if (!toolKey) return send(res, 400, { error: "tool nomi kerak" });
      const overrides = { ...toolOverridesOf(connector) };

      if (req.method === "DELETE") {
        delete overrides[toolKey];
      } else {
        const clean = normalizeToolOverride(body?.override ?? body, connector.prefix);
        if (clean) overrides[toolKey] = clean;
        else delete overrides[toolKey];
        if (clean?.name) {
          // Nom to'qnashuvini tekshirish (backend tool'lari + boshqa nomi o'zgargan tool'lar)
          let backendTools = connector.toolsCache || null;
          if (!backendTools) {
            try {
              backendTools = (await listBackendTools(connector, 10000)).tools;
            } catch {
              /* backend javob bermasa, mavjud cache/overrides orqali tekshiramiz */
            }
          }
          const probe = { ...connector, toolOverrides: overrides };
          const seen = new Set();
          const names = backendTools
            ? backendTools.map((t) => exposeTool(probe, t)?.name).filter(Boolean)
            : Object.values(overrides)
                .filter((o) => o.name && o.enabled !== false)
                .map((o) => (o.exactName ? o.name : `${connector.prefix}__${o.name}`));
          for (const n of names) {
            if (seen.has(n)) return send(res, 409, { error: `Bu nom band: ${n}` });
            seen.add(n);
          }
        }
      }

      connector.toolOverrides = overrides;
      connector.updatedAt = new Date().toISOString();
      await saveAccount(account);
      return send(res, 200, { ok: true, override: overrides[toolKey] || null });
    }

    // Outbound OAuth start for a connector
    m = match(p, "/api/account/:accountId/connectors/:id/oauth/start");
    if (m && req.method === "POST") {
      const body = await readBody(req).catch(() => ({}));
      const pass = passwordFrom(req) || body?._password || body?.password;
      const account = await requireAdmin(m.accountId, pass);
      const connector = account.connectors.find((x) => x.id === m.id);
      if (!connector) return send(res, 404, { error: "Connector topilmadi" });

      if (connector.authType !== "oauth") {
        connector.authType = "oauth";
        connector.authHeader = "";
        connector.authValue = "";
        connector.updatedAt = new Date().toISOString();
        await saveAccount(account);
      }

      const meta = await discoverOAuthMetadata(connector.url);
      const callbackUri = `${origin}/api/oauth/connector-callback`;
      const resolvedIssuer = meta.authMeta.issuer || meta.authServerOrigin;
      const sameIssuer = connector.oauth?.issuer && connector.oauth.issuer === resolvedIssuer;
      let clientId = sameIssuer ? (connector.oauth?.clientId || "") : "";
      let clientSecret = sameIssuer ? (connector.oauth?.clientSecret || "") : "";
      if (!clientId) {
        if (!meta.authMeta.registration_endpoint) {
          return send(res, 400, { error: "Upstream server Dynamic Client Registration (registration_endpoint) qo'llamaydi" });
        }
        const reg = await registerDynamicClient(meta.authMeta.registration_endpoint, {
          clientName: `MCP Hub (${account.username})`,
          redirectUri: callbackUri,
        });
        clientId = reg.client_id;
        clientSecret = reg.client_secret || "";
      }

      const pkce = generatePkcePair();
      const state = randomToken(24);
      await saveOutboundOAuthState(state, {
        accountId: account.accountId,
        connectorId: connector.id,
        redirectUri: callbackUri,
        clientId,
        clientSecret,
        codeVerifier: pkce.codeVerifier,
        issuer: resolvedIssuer,
        authorizationEndpoint: meta.authMeta.authorization_endpoint,
        tokenEndpoint: meta.authMeta.token_endpoint,
        registrationEndpoint: meta.authMeta.registration_endpoint || "",
      });

      const authUrl = new URL(meta.authMeta.authorization_endpoint);
      authUrl.searchParams.set("response_type", "code");
      authUrl.searchParams.set("client_id", clientId);
      authUrl.searchParams.set("redirect_uri", callbackUri);
      authUrl.searchParams.set("code_challenge", pkce.codeChallenge);
      authUrl.searchParams.set("code_challenge_method", "S256");
      authUrl.searchParams.set("state", state);
      const scopeSource = Array.isArray(meta.resourceMeta?.scopes_supported) && meta.resourceMeta.scopes_supported.length
        ? meta.resourceMeta.scopes_supported
        : meta.authMeta.scopes_supported;
      const scopes = Array.isArray(scopeSource) && scopeSource.length
        ? scopeSource.join(" ")
        : "mcp";
      authUrl.searchParams.set("scope", scopes);
      if (meta.resourceMeta?.resource) {
        authUrl.searchParams.set("resource", meta.resourceMeta.resource);
      }

      return send(res, 200, { authorizeUrl: authUrl.toString() });
    }

    // Inbound OAuth tokenlar ro'yxati / bekor qilish
    m = match(p, "/api/account/:accountId/oauth-tokens");
    if (m && (req.method === "GET" || req.method === "POST")) {
      const body = await readBody(req).catch(() => ({}));
      const pass = passwordFrom(req) || body?._password || body?.password;
      const account = await requireAdmin(m.accountId, pass);
      const tokens = await listOAuthTokens(account.accountId);
      return send(res, 200, { tokens });
    }

    m = match(p, "/api/account/:accountId/oauth-tokens/:tokenId");
    if (m && req.method === "DELETE") {
      const body = await readBody(req).catch(() => ({}));
      const pass = passwordFrom(req) || body?._password || body?.password;
      const account = await requireAdmin(m.accountId, pass);
      const ok = await revokeOAuthTokenById(account.accountId, m.tokenId);
      if (!ok) return send(res, 404, { error: "Token topilmadi" });
      return send(res, 200, { ok: true });
    }

    // MCP endpoint (OAuth 2.1 Bearer only)
    const isRootMcp = p === "/mcp" || p === "/mcp/" || p === "/api/mcp" || p === "/api/mcp/";
    m = isRootMcp ? { accountId: null } : (match(p, "/mcp/:accountId") || match(p, "/api/mcp/:accountId"));
    if (m) {
      const bearerToken = bearer(req);
      let account = null;
      if (bearerToken) {
        const verified = await verifyOAuthAccessToken(bearerToken, m.accountId);
        if (verified) account = verified.account;
      }
      if (!account) {
        const metaPath = m.accountId ? `/mcp/${m.accountId}` : p;
        const errPart = bearerToken ? 'error="invalid_token", ' : "";
        return send(
          res,
          401,
          { error: "unauthorized", error_description: "OAuth 2.1 Bearer token talab qilinadi" },
          {
            "WWW-Authenticate": `Bearer ${errPart}resource_metadata="${origin}/.well-known/oauth-protected-resource${metaPath}"`,
          }
        );
      }
      return handleMcp(req, res, account);
    }

    return send(res, 404, { error: "Topilmadi" });
  } catch (err) {
    return send(res, err.status || 500, { error: err.message || "Server xatosi" });
  }
}

const server = http.createServer(handleRequest);

export { server, handleRequest };

export default async function vercel(req, res) {
  return handleRequest(req, res);
}

if (!process.env.VERCEL && !process.env.NODE_TEST_CONTEXT) {
  server.listen(PORT, () => {
    console.log(`MCP Hub: http://localhost:${PORT}`);
  });
}
