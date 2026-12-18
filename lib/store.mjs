import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import path from "node:path";
import { token } from "./ids.mjs";
import { constantTimeEqualHex, randomToken, sha256Hex } from "./oauth.mjs";
import { decryptSecret, encryptSecret } from "./crypto.mjs";

const FILE =
  process.env.HUB_DATA_FILE ||
  (process.env.VERCEL ? "/tmp/mcp-hub-store.json" : path.join(process.cwd(), "data", "store.json"));
const UPSTASH_URL = process.env.UPSTASH_REDIS_REST_URL || "";
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || "";
const KEY = process.env.HUB_STORE_KEY || "mcp-hub:store";

function legacyHashPassword(password) {
  return createHash("sha256").update(password + "mcp-hub-salt").digest("hex");
}

function hashPasswordScrypt(password) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(String(password), salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function verifyPasswordHash(password, storedHash) {
  const str = String(storedHash || "");
  if (!str) return false;
  if (str.startsWith("scrypt:")) {
    const parts = str.split(":");
    if (parts.length !== 3) return false;
    const [, salt, expectedHex] = parts;
    const derived = scryptSync(String(password), salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    return derived.length === expected.length && timingSafeEqual(derived, expected);
  }
  return constantTimeEqualHex(legacyHashPassword(password), str);
}

function emptyStore() {
  return {
    accounts: {},
    usernames: {},
    oauthClients: {},
    oauthCodes: {},
    oauthTokens: {},
    outboundOAuthStates: {},
  };
}

function ensureStoreShape(store) {
  if (!store.accounts) store.accounts = {};
  if (!store.usernames) store.usernames = {};
  if (!store.oauthClients) store.oauthClients = {};
  if (!store.oauthCodes) store.oauthCodes = {};
  if (!store.oauthTokens) store.oauthTokens = {};
  if (!store.outboundOAuthStates) store.outboundOAuthStates = {};
  return store;
}

function pruneExpired(store) {
  const now = Date.now();
  for (const [k, c] of Object.entries(store.oauthCodes)) {
    if (!c || (c.expiresAt && Date.parse(c.expiresAt) <= now) || c.usedAt) {
      delete store.oauthCodes[k];
    }
  }
  for (const [k, s] of Object.entries(store.outboundOAuthStates)) {
    if (!s || (s.expiresAt && Date.parse(s.expiresAt) <= now)) {
      delete store.outboundOAuthStates[k];
    }
  }
}

async function redis(command) {
  const res = await fetch(`${UPSTASH_URL.replace(/\/$/, "")}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${UPSTASH_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`Upstash error: ${res.status}`);
  const json = await res.json();
  return json.result;
}

function hydrateAccountSecrets(account) {
  if (!account || !Array.isArray(account.connectors)) return account;
  account.connectors = account.connectors.map((c) => {
    const copy = { ...c };
    if (copy.authValue) copy.authValue = decryptSecret(copy.authValue);
    if (copy.oauth && typeof copy.oauth === "object") {
      copy.oauth = {
        ...copy.oauth,
        ...(copy.oauth.accessToken ? { accessToken: decryptSecret(copy.oauth.accessToken) } : {}),
        ...(copy.oauth.refreshToken ? { refreshToken: decryptSecret(copy.oauth.refreshToken) } : {}),
        ...(copy.oauth.clientSecret ? { clientSecret: decryptSecret(copy.oauth.clientSecret) } : {}),
      };
    }
    return copy;
  });
  return account;
}

function sealAccountSecrets(account) {
  if (!account || !Array.isArray(account.connectors)) return account;
  const copy = {
    ...account,
    connectors: account.connectors.map((c) => {
      const cCopy = { ...c };
      if (cCopy.authValue) cCopy.authValue = encryptSecret(cCopy.authValue);
      if (cCopy.oauth && typeof cCopy.oauth === "object") {
        cCopy.oauth = {
          ...cCopy.oauth,
          ...(cCopy.oauth.accessToken ? { accessToken: encryptSecret(cCopy.oauth.accessToken) } : {}),
          ...(cCopy.oauth.refreshToken ? { refreshToken: encryptSecret(cCopy.oauth.refreshToken) } : {}),
          ...(cCopy.oauth.clientSecret ? { clientSecret: encryptSecret(cCopy.oauth.clientSecret) } : {}),
        };
      }
      return cCopy;
    }),
  };
  return copy;
}

async function readStore() {
  let store;
  if (UPSTASH_URL && UPSTASH_TOKEN) {
    const raw = await redis(["GET", KEY]);
    if (!raw) return emptyStore();
    store = ensureStoreShape(typeof raw === "string" ? JSON.parse(raw) : raw);
  } else {
    try {
      const raw = await readFile(FILE, "utf8");
      store = ensureStoreShape(JSON.parse(raw));
    } catch {
      return emptyStore();
    }
  }
  for (const id of Object.keys(store.accounts)) {
    hydrateAccountSecrets(store.accounts[id]);
  }
  return store;
}

async function writeStore(store) {
  pruneExpired(store);
  const sealed = {
    ...store,
    accounts: Object.fromEntries(
      Object.entries(store.accounts || {}).map(([id, acc]) => [id, sealAccountSecrets(acc)])
    ),
  };
  if (UPSTASH_URL && UPSTASH_TOKEN) {
    await redis(["SET", KEY, JSON.stringify(sealed)]);
    return;
  }
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(sealed, null, 2), "utf8");
}

export function storageMode() {
  if (UPSTASH_URL && UPSTASH_TOKEN) return "upstash";
  return "file";
}

export async function createAccount({ username, password }) {
  if (!username || !password) {
    const err = new Error("Username and password are required");
    err.status = 400;
    throw err;
  }
  if (!/^[a-zA-Z0-9_]{3,32}$/.test(username)) {
    const err = new Error("Username must be 3–32 characters (letters, numbers, underscores)");
    err.status = 400;
    throw err;
  }
  if (String(password).length < 8) {
    const err = new Error("Password must be at least 8 characters long");
    err.status = 400;
    throw err;
  }

  const store = await readStore();
  if (store.usernames[username.toLowerCase()]) {
    const err = new Error("Username is already taken");
    err.status = 409;
    throw err;
  }

  const accountId = token(8);
  const mcpKey = token(24);
  const passwordHash = hashPasswordScrypt(password);

  store.accounts[accountId] = {
    accountId,
    username,
    passwordHash,
    mcpKey,
    createdAt: new Date().toISOString(),
    connectors: [],
    auditLogs: [],
  };
  store.usernames[username.toLowerCase()] = accountId;

  await writeStore(store);
  return store.accounts[accountId];
}

export async function loginAccount({ username, password }) {
  if (!username || !password) {
    const err = new Error("Username and password are required");
    err.status = 400;
    throw err;
  }

  const store = await readStore();
  const accountId = store.usernames[username.toLowerCase()];
  if (!accountId) {
    const err = new Error("Invalid username or password");
    err.status = 401;
    throw err;
  }

  const account = store.accounts[accountId];
  if (!account || !verifyPasswordHash(password, account.passwordHash)) {
    const err = new Error("Invalid username or password");
    err.status = 401;
    throw err;
  }

  // Transparently upgrade legacy SHA-256 password hash to scrypt on login
  if (!String(account.passwordHash || "").startsWith("scrypt:")) {
    account.passwordHash = hashPasswordScrypt(password);
    await writeStore(store);
  }

  return account;
}

export async function getAccount(accountId) {
  const store = await readStore();
  return store.accounts[accountId] || null;
}

export async function requireAdmin(accountId, password) {
  const store = await readStore();
  const account = store.accounts[accountId];
  if (!account) {
    const err = new Error("Account not found");
    err.status = 401;
    throw err;
  }
  if (!verifyPasswordHash(password, account.passwordHash)) {
    const err = new Error("Invalid password");
    err.status = 401;
    throw err;
  }
  return account;
}

export async function requireMcp(accountId, mcpKey) {
  const account = await getAccount(accountId);
  if (!account || !mcpKey || account.mcpKey !== mcpKey) {
    const err = new Error("Invalid MCP key");
    err.status = 401;
    throw err;
  }
  return account;
}

export async function saveAccount(account) {
  const store = await readStore();
  store.accounts[account.accountId] = account;
  await writeStore(store);
  return account;
}

export async function appendAuditLog(accountId, entry) {
  const store = await readStore();
  const account = store.accounts[accountId];
  if (!account) return;
  if (!Array.isArray(account.auditLogs)) account.auditLogs = [];
  account.auditLogs.unshift({
    id: token(6),
    ts: new Date().toISOString(),
    ...entry,
  });
  if (account.auditLogs.length > 100) {
    account.auditLogs = account.auditLogs.slice(0, 100);
  }
  await writeStore(store);
}

export async function updateConnectorOAuth(accountId, connectorId, oauthData) {
  const store = await readStore();
  const account = store.accounts[accountId];
  if (!account) return null;
  const idx = (account.connectors || []).findIndex((c) => c.id === connectorId);
  if (idx < 0) return null;
  account.connectors[idx] = {
    ...account.connectors[idx],
    authType: "oauth",
    oauth: {
      ...(account.connectors[idx].oauth || {}),
      ...oauthData,
      updatedAt: new Date().toISOString(),
    },
  };
  await writeStore(store);
  return account.connectors[idx];
}

export function publicConnector(connector) {
  if (!connector) return connector;
  const copy = { ...connector };
  const oauthConnected = Boolean(copy.oauth && (copy.oauth.accessToken || copy.oauth.refreshToken));
  copy.oauthConnected = oauthConnected;
  copy.oauthClientId = copy.oauth?.clientId || null;
  if (copy.authValue) {
    copy.hasAuthValue = true;
    delete copy.authValue;
  } else {
    copy.hasAuthValue = false;
  }
  if (copy.oauth) {
    copy.oauth = {
      connected: oauthConnected,
      clientId: copy.oauth.clientId || "",
      issuer: copy.oauth.issuer || "",
      authorizationEndpoint: copy.oauth.authorizationEndpoint || "",
      tokenEndpoint: copy.oauth.tokenEndpoint || "",
      registrationEndpoint: copy.oauth.registrationEndpoint || "",
      expiresAt: copy.oauth.expiresAt || null,
      hasRefreshToken: Boolean(copy.oauth.refreshToken),
      scope: copy.oauth.scope || "",
      updatedAt: copy.oauth.updatedAt || null,
    };
  }
  return copy;
}

export function publicAccount(account) {
  return {
    accountId: account.accountId,
    username: account.username,
    mcpKey: account.mcpKey,
    createdAt: account.createdAt,
    connectors: (account.connectors || []).map(publicConnector),
    auditLogs: Array.isArray(account.auditLogs) ? account.auditLogs.slice(0, 50) : [],
    storage: storageMode(),
  };
}

// ============================================================================
// Inbound OAuth 2.1 Server Store
// ============================================================================

function getHubOAuthSecret() {
  const raw =
    process.env.HUB_OAUTH_SECRET ||
    process.env.HUB_MASTER_KEY ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    "mcp-hub-oauth-2.1-stateless-v1";
  return String(raw).trim();
}

function signHubToken(prefix, payloadObj) {
  const encoded = Buffer.from(JSON.stringify(payloadObj), "utf8").toString("base64url");
  const sig = createHmac("sha256", getHubOAuthSecret()).update(encoded).digest("base64url");
  return `${prefix}${encoded}.${sig}`;
}

function verifyHubToken(prefix, rawToken) {
  const str = String(rawToken || "").trim();
  if (!str.startsWith(prefix)) return null;
  const rest = str.slice(prefix.length);
  const dot = rest.indexOf(".");
  if (dot <= 0 || dot === rest.length - 1) return null;
  const encoded = rest.slice(0, dot);
  const sig = rest.slice(dot + 1);
  const expected = createHmac("sha256", getHubOAuthSecret()).update(encoded).digest("base64url");
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

export function matchesHubRedirectUri(registeredUris, candidateUri) {
  if (!Array.isArray(registeredUris) || typeof candidateUri !== "string" || !candidateUri) return false;
  if (registeredUris.includes(candidateUri)) return true;
  let cand;
  try {
    cand = new URL(candidateUri);
  } catch {
    return false;
  }
  const loopbackHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);
  if (cand.protocol === "http:" && loopbackHosts.has(cand.hostname)) {
    for (const regRaw of registeredUris) {
      try {
        const reg = new URL(regRaw);
        if (
          reg.protocol === "http:" &&
          loopbackHosts.has(reg.hostname) &&
          reg.pathname === cand.pathname
        ) {
          return true;
        }
      } catch {
        // ignore
      }
    }
  }
  return false;
}

export async function registerOAuthClient({ clientName, redirectUris, tokenEndpointAuthMethod = "none" }) {
  const store = await readStore();
  let clientSecret = null;
  let clientSecretHash = null;
  if (tokenEndpointAuthMethod === "client_secret_post" || tokenEndpointAuthMethod === "client_secret_basic") {
    clientSecret = "hub_sec_" + randomToken(24);
    clientSecretHash = sha256Hex(clientSecret);
  }
  const iat = Math.floor(Date.now() / 1000);
  const clientId = signHubToken("hub_cid_", {
    v: 1,
    name: clientName,
    uris: redirectUris,
    auth: tokenEndpointAuthMethod,
    csh: clientSecretHash,
    iat,
  });
  const record = {
    clientId,
    clientName,
    redirectUris,
    tokenEndpointAuthMethod,
    clientSecretHash,
    createdAt: new Date().toISOString(),
  };
  store.oauthClients[clientId] = record;
  await writeStore(store);
  return {
    client_id: clientId,
    ...(clientSecret ? { client_secret: clientSecret } : {}),
    client_id_issued_at: iat,
    client_secret_expires_at: 0,
    client_name: clientName,
    redirect_uris: redirectUris,
    grant_types: ["authorization_code", "refresh_token"],
    response_types: ["code"],
    token_endpoint_auth_method: tokenEndpointAuthMethod,
  };
}

export async function getOAuthClient(clientId) {
  const cid = String(clientId || "").trim();
  if (!cid) return null;
  if (cid.startsWith("hub_cid_")) {
    const payload = verifyHubToken("hub_cid_", cid);
    if (!payload || payload.v !== 1 || !Array.isArray(payload.uris)) return null;
    return {
      clientId: cid,
      clientName: payload.name || "MCP Client",
      redirectUris: payload.uris,
      tokenEndpointAuthMethod: payload.auth || "none",
      clientSecretHash: payload.csh || null,
    };
  }
  const store = await readStore();
  if (store.oauthClients[cid]) return store.oauthClients[cid];
  // Support public/CIMD clients that did not pre-register via DCR
  if (!cid.startsWith("hub_cli_") && /^[A-Za-z0-9._:/~-]{1,256}$/.test(cid)) {
    return {
      clientId: cid,
      clientName: cid.startsWith("https://")
        ? (() => {
            try {
              return new URL(cid).hostname;
            } catch {
              return "MCP Client";
            }
          })()
        : cid,
      redirectUris: null,
      tokenEndpointAuthMethod: "none",
      clientSecretHash: null,
      unregisteredPublic: true,
    };
  }
  return null;
}

export async function createOAuthCode({ clientId, accountId, redirectUri, codeChallenge, scopes, ttlSeconds }) {
  const store = await readStore();
  const code = "hub_code_" + randomToken(24);
  const codeHash = sha256Hex(code);
  store.oauthCodes[codeHash] = {
    codeHash,
    clientId,
    accountId,
    redirectUri,
    codeChallenge,
    scopes,
    ttlSeconds,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
    usedAt: null,
  };
  await writeStore(store);
  return code;
}

export async function consumeOAuthCode(code) {
  const store = await readStore();
  const codeHash = sha256Hex(code);
  const rec = store.oauthCodes[codeHash];
  if (!rec) return null;
  if (rec.usedAt || Date.parse(rec.expiresAt) <= Date.now()) {
    delete store.oauthCodes[codeHash];
    await writeStore(store);
    return null;
  }
  rec.usedAt = new Date().toISOString();
  delete store.oauthCodes[codeHash];
  await writeStore(store);
  return rec;
}

export async function issueOAuthTokens({ clientId, accountId, scopes, ttlSeconds }) {
  const store = await readStore();
  const tokenId = token(16);
  const accessSecret = randomToken(32);
  const refreshSecret = randomToken(32);
  const accessToken = `hub_at_${tokenId}.${accessSecret}`;
  const refreshToken = `hub_rt_${tokenId}.${refreshSecret}`;

  const now = Date.now();
  const ttl = Number(ttlSeconds) || 86400;
  const expiresAt = new Date(now + ttl * 1000).toISOString();
  const refreshExpiresAt = new Date(now + Math.max(ttl, 30 * 86400) * 1000).toISOString();

  const client = store.oauthClients[clientId] || (await getOAuthClient(clientId));
  store.oauthTokens[tokenId] = {
    tokenId,
    clientId,
    clientName: client?.clientName || "MCP Client",
    accountId,
    scopes,
    ttlSeconds: ttl,
    accessHash: sha256Hex(accessSecret),
    refreshHash: sha256Hex(refreshSecret),
    createdAt: new Date(now).toISOString(),
    expiresAt,
    refreshExpiresAt,
    revokedAt: null,
    lastUsedAt: null,
  };
  await writeStore(store);
  return {
    access_token: accessToken,
    token_type: "Bearer",
    expires_in: ttl,
    refresh_token: refreshToken,
    scope: scopes.join(" "),
  };
}

export async function refreshOAuthTokens(rawRefreshToken, expectedClientId = null) {
  const match = /^hub_rt_([a-zA-Z0-9_-]+)\.([A-Za-z0-9_-]+)$/.exec(String(rawRefreshToken || "").trim());
  if (!match) return null;
  const [, tokenId, secret] = match;

  const store = await readStore();
  const rec = store.oauthTokens[tokenId];
  if (!rec || rec.revokedAt) return null;
  if (expectedClientId && rec.clientId !== expectedClientId) return null;
  if (rec.refreshExpiresAt && Date.parse(rec.refreshExpiresAt) <= Date.now()) return null;
  if (!constantTimeEqualHex(sha256Hex(secret), rec.refreshHash)) return null;

  const newAccessSecret = randomToken(32);
  const newRefreshSecret = randomToken(32);
  const now = Date.now();
  const ttl = rec.ttlSeconds || 86400;

  rec.accessHash = sha256Hex(newAccessSecret);
  rec.refreshHash = sha256Hex(newRefreshSecret);
  rec.expiresAt = new Date(now + ttl * 1000).toISOString();
  rec.refreshExpiresAt = new Date(now + Math.max(ttl, 30 * 86400) * 1000).toISOString();
  rec.lastUsedAt = new Date(now).toISOString();
  await writeStore(store);

  return {
    access_token: `hub_at_${tokenId}.${newAccessSecret}`,
    token_type: "Bearer",
    expires_in: ttl,
    refresh_token: `hub_rt_${tokenId}.${newRefreshSecret}`,
    scope: (rec.scopes || ["mcp"]).join(" "),
  };
}

export async function verifyOAuthAccessToken(rawToken, expectedAccountId = null) {
  const match = /^hub_at_([a-zA-Z0-9_-]+)\.([A-Za-z0-9_-]+)$/.exec(String(rawToken || "").trim());
  if (!match) return null;
  const [, tokenId, secret] = match;

  const store = await readStore();
  const rec = store.oauthTokens[tokenId];
  if (!rec || rec.revokedAt) return null;
  if (rec.expiresAt && Date.parse(rec.expiresAt) <= Date.now()) return null;
  if (expectedAccountId && rec.accountId !== expectedAccountId) return null;
  if (!constantTimeEqualHex(sha256Hex(secret), rec.accessHash)) return null;

  const account = store.accounts[rec.accountId];
  if (!account) return null;
  return { account, tokenRecord: rec };
}

export async function revokeOAuthToken(rawToken) {
  const match = /^hub_(?:at|rt)_([a-zA-Z0-9_-]+)\.([A-Za-z0-9_-]+)$/.exec(String(rawToken || "").trim());
  if (!match) return false;
  const [, tokenId, secret] = match;
  const store = await readStore();
  const rec = store.oauthTokens[tokenId];
  if (!rec) return false;
  const h = sha256Hex(secret);
  if (!constantTimeEqualHex(h, rec.accessHash) && !constantTimeEqualHex(h, rec.refreshHash)) {
    return false;
  }
  rec.revokedAt = new Date().toISOString();
  await writeStore(store);
  return true;
}

export async function listOAuthTokens(accountId) {
  const store = await readStore();
  return Object.values(store.oauthTokens)
    .filter((t) => t.accountId === accountId && !t.revokedAt)
    .map((t) => ({
      tokenId: t.tokenId,
      clientId: t.clientId,
      clientName: t.clientName,
      scopes: t.scopes,
      createdAt: t.createdAt,
      expiresAt: t.expiresAt,
      lastUsedAt: t.lastUsedAt,
    }));
}

export async function revokeOAuthTokenById(accountId, tokenId) {
  const store = await readStore();
  const rec = store.oauthTokens[tokenId];
  if (!rec || rec.accountId !== accountId) return false;
  rec.revokedAt = new Date().toISOString();
  await writeStore(store);
  return true;
}

// ============================================================================
// Outbound OAuth PKCE State (Hub -> Upstream Connector)
// ============================================================================

export async function saveOutboundOAuthState(state, data) {
  const store = await readStore();
  store.outboundOAuthStates[state] = {
    ...data,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
  };
  await writeStore(store);
}

export async function consumeOutboundOAuthState(state) {
  const store = await readStore();
  const rec = store.outboundOAuthStates[state];
  if (!rec) return null;
  delete store.outboundOAuthStates[state];
  await writeStore(store);
  if (rec.expiresAt && Date.parse(rec.expiresAt) <= Date.now()) return null;
  return rec;
}
