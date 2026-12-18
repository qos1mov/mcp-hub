import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { validateOutboundUrl } from "./security.mjs";

export const OAUTH_SCOPES = ["mcp", "mcp:read", "mcp:write"];
export const ALLOWED_TTLS = new Set([3600, 86400, 604800, 2592000]);
export const UPSTREAM_FETCH_HEADERS = {
  "ngrok-skip-browser-warning": "1",
  "User-Agent": "mcp-hub/1.0",
};

export function sha256Hex(input) {
  return createHash("sha256").update(input).digest("hex");
}

export function sha256Base64Url(input) {
  return createHash("sha256")
    .update(input)
    .digest("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export function constantTimeEqualHex(aHex, bHex) {
  if (typeof aHex !== "string" || typeof bHex !== "string") return false;
  if (aHex.length !== bHex.length || aHex.length === 0 || aHex.length % 2 !== 0) return false;
  try {
    const a = Buffer.from(aHex, "hex");
    const b = Buffer.from(bHex, "hex");
    return a.length === b.length && timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function randomToken(bytes = 24) {
  return randomBytes(bytes)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export function verifyPkceS256(codeVerifier, codeChallenge) {
  if (typeof codeVerifier !== "string" || typeof codeChallenge !== "string") return false;
  if (!/^[A-Za-z0-9._~-]{43,128}$/.test(codeVerifier)) return false;
  if (!/^[A-Za-z0-9_-]{43,128}$/.test(codeChallenge)) return false;
  const computed = sha256Base64Url(codeVerifier);
  if (computed.length !== codeChallenge.length) return false;
  return timingSafeEqual(Buffer.from(computed, "utf8"), Buffer.from(codeChallenge, "utf8"));
}

export function generatePkcePair() {
  const codeVerifier = randomToken(32);
  const codeChallenge = sha256Base64Url(codeVerifier);
  return { codeVerifier, codeChallenge, method: "S256" };
}

export function isValidRedirectUri(uri) {
  if (typeof uri !== "string" || !uri.trim() || uri.length > 512) return false;
  try {
    const u = new URL(uri);
    if (u.hash) return false;
    if (u.protocol === "https:") return Boolean(u.hostname);
    if (u.protocol === "http:") {
      return u.hostname === "localhost" || u.hostname === "127.0.0.1" || u.hostname === "[::1]";
    }
    if (/^[a-z][a-z0-9+.-]{1,31}:$/.test(u.protocol)) {
      const blocked = new Set(["javascript:", "data:", "vbscript:", "file:", "blob:", "about:"]);
      return !blocked.has(u.protocol);
    }
    return false;
  } catch {
    return false;
  }
}

export function sanitizeScopes(raw) {
  const list = Array.isArray(raw)
    ? raw
    : typeof raw === "string"
      ? raw.split(/\s+/).filter(Boolean)
      : [];
  const filtered = list.filter((s) => OAUTH_SCOPES.includes(s));
  return filtered.length ? [...new Set(filtered)] : ["mcp"];
}

export async function discoverOAuthMetadata(mcpUrl) {
  const target = await validateOutboundUrl(mcpUrl);
  const origin = target.origin;

  let authServerOrigin = origin;
  let resourceMeta = null;

  const prmCandidates = [
    `${origin}/.well-known/oauth-protected-resource${target.pathname === "/" ? "" : target.pathname}`,
    `${origin}/.well-known/oauth-protected-resource`,
  ];

  for (const prmUrl of prmCandidates) {
    try {
      await validateOutboundUrl(prmUrl);
      const r = await fetch(prmUrl, { headers: { ...UPSTREAM_FETCH_HEADERS, Accept: "application/json" } });
      if (r.ok) {
        resourceMeta = await r.json();
        if (Array.isArray(resourceMeta?.authorization_servers) && resourceMeta.authorization_servers[0]) {
          authServerOrigin = String(resourceMeta.authorization_servers[0]).replace(/\/+$/, "");
        }
        break;
      }
    } catch {
      // continue
    }
  }

  if (!resourceMeta) {
    try {
      const probe = await fetch(mcpUrl, {
        method: "POST",
        headers: { ...UPSTREAM_FETCH_HEADERS, "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
      });
      const www = probe.headers.get("www-authenticate") || "";
      const m = /resource_metadata="([^"]+)"/i.exec(www);
      if (m?.[1]) {
        await validateOutboundUrl(m[1]);
        const r = await fetch(m[1], { headers: { ...UPSTREAM_FETCH_HEADERS, Accept: "application/json" } });
        if (r.ok) {
          resourceMeta = await r.json();
          if (Array.isArray(resourceMeta?.authorization_servers) && resourceMeta.authorization_servers[0]) {
            authServerOrigin = String(resourceMeta.authorization_servers[0]).replace(/\/+$/, "");
          }
        }
      }
    } catch {
      // continue to AS metadata discovery
    }
  }

  const asUrlObj = await validateOutboundUrl(authServerOrigin);
  const asPath = asUrlObj.pathname === "/" ? "" : asUrlObj.pathname.replace(/\/+$/, "");
  const asBase = asUrlObj.origin;
  const asCandidates = [
    ...(asPath ? [`${asBase}/.well-known/oauth-authorization-server${asPath}`, `${asBase}/.well-known/openid-configuration${asPath}`] : []),
    `${asBase}/.well-known/oauth-authorization-server`,
    `${asBase}/.well-known/openid-configuration`,
  ];
  let authMeta = null;
  for (const asUrl of asCandidates) {
    try {
      await validateOutboundUrl(asUrl);
      const r = await fetch(asUrl, { headers: { ...UPSTREAM_FETCH_HEADERS, Accept: "application/json" } });
      if (r.ok) {
        authMeta = await r.json();
        if (authMeta?.authorization_endpoint && authMeta?.token_endpoint) break;
      }
    } catch {
      // continue
    }
  }

  if (!authMeta?.authorization_endpoint || !authMeta?.token_endpoint) {
    throw new Error(`OAuth metadata not found for ${mcpUrl}`);
  }

  await validateOutboundUrl(authMeta.authorization_endpoint);
  await validateOutboundUrl(authMeta.token_endpoint);
  if (authMeta.registration_endpoint) {
    await validateOutboundUrl(authMeta.registration_endpoint);
  }

  return {
    origin,
    authServerOrigin,
    resourceMeta,
    authMeta,
  };
}

export async function registerDynamicClient(registrationEndpoint, { clientName, redirectUri }) {
  await validateOutboundUrl(registrationEndpoint);
  const res = await fetch(registrationEndpoint, {
    method: "POST",
    headers: { ...UPSTREAM_FETCH_HEADERS, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_name: clientName || "MCP Hub",
      redirect_uris: [redirectUri],
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      token_endpoint_auth_method: "none",
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.client_id) {
    throw new Error(data.error_description || data.error || `DCR failed: HTTP ${res.status}`);
  }
  return data;
}

export async function exchangeAuthorizationCode(tokenEndpoint, { code, redirectUri, clientId, clientSecret, codeVerifier }) {
  await validateOutboundUrl(tokenEndpoint);
  const params = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri,
    client_id: clientId,
    code_verifier: codeVerifier,
  });
  if (clientSecret) params.set("client_secret", clientSecret);

  const res = await fetch(tokenEndpoint, {
    method: "POST",
    headers: {
      ...UPSTREAM_FETCH_HEADERS,
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: params.toString(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description || data.error || `Token exchange failed: HTTP ${res.status}`);
  }
  return data;
}

export async function refreshAccessToken(tokenEndpoint, { refreshToken, clientId, clientSecret }) {
  await validateOutboundUrl(tokenEndpoint);
  const params = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
    client_id: clientId,
  });
  if (clientSecret) params.set("client_secret", clientSecret);

  const res = await fetch(tokenEndpoint, {
    method: "POST",
    headers: {
      ...UPSTREAM_FETCH_HEADERS,
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: params.toString(),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description || data.error || `Token refresh failed: HTTP ${res.status}`);
  }
  return data;
}
