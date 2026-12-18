process.env.HUB_ALLOW_PRIVATE_URLS = "true";
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const tmpDir = await mkdtemp(path.join(os.tmpdir(), "mcphub-oauth-"));
process.env.HUB_DATA_FILE = path.join(tmpDir, "store.json");

const { server } = await import("../server.mjs");
const { generatePkcePair } = await import("../lib/oauth.mjs");

let baseUrl = "";
let mockUpstream = null;
let mockUpstreamUrl = "";
let upstreamTokenCalls = 0;
const upstreamObservedHeaders = [];

describe("MCP Hub OAuth 2.1 Server + Client", () => {
  before(async () => {
    await new Promise((resolve) => {
      server.listen(0, "127.0.0.1", () => {
        const addr = server.address();
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });

    // Mock upstream OAuth-protected MCP server
    mockUpstream = http.createServer(async (req, res) => {
      upstreamObservedHeaders.push({
        path: req.url,
        ngrokSkip: req.headers["ngrok-skip-browser-warning"],
        userAgent: req.headers["user-agent"],
      });
      const u = new URL(req.url, "http://127.0.0.1");
      if (u.pathname === "/.well-known/oauth-protected-resource") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ resource: `${mockUpstreamUrl}/mcp`, authorization_servers: [mockUpstreamUrl] }));
      }
      if (u.pathname === "/.well-known/oauth-authorization-server") {
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
          issuer: mockUpstreamUrl,
          authorization_endpoint: `${mockUpstreamUrl}/oauth/authorize`,
          token_endpoint: `${mockUpstreamUrl}/api/oauth/token`,
          registration_endpoint: `${mockUpstreamUrl}/api/oauth/register`,
          code_challenge_methods_supported: ["S256"],
        }));
      }
      if (req.method === "POST" && u.pathname === "/api/oauth/register") {
        res.writeHead(201, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ client_id: "up_cli_1", redirect_uris: [`${baseUrl}/api/oauth/connector-callback`] }));
      }
      if (req.method === "POST" && u.pathname === "/api/oauth/token") {
        upstreamTokenCalls += 1;
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({
          access_token: `up_at_${upstreamTokenCalls}`,
          refresh_token: `up_rt_${upstreamTokenCalls}`,
          expires_in: 3600,
          token_type: "Bearer",
        }));
      }
      if (u.pathname === "/mcp") {
        const auth = req.headers.authorization || "";
        if (auth !== "Bearer up_at_2") {
          // Force first token to 401 so refresh flow is tested!
          res.writeHead(401, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ error: "invalid_token" }));
        }
        const chunks = [];
        for await (const c of req) chunks.push(c);
        const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        res.writeHead(200, { "Content-Type": "application/json" });
        if (body.method === "initialize") {
          return res.end(JSON.stringify({ jsonrpc: "2.0", id: body.id, result: { protocolVersion: "2025-03-26", serverInfo: { name: "mock-up", version: "1.0" }, capabilities: {} } }));
        }
        if (body.method === "tools/list") {
          return res.end(JSON.stringify({ jsonrpc: "2.0", id: body.id, result: { tools: [{ name: "ping", description: "Pong", inputSchema: { type: "object", properties: {} } }] } }));
        }
        if (body.method === "tools/call") {
          return res.end(JSON.stringify({ jsonrpc: "2.0", id: body.id, result: { content: [{ type: "text", text: `pong:${body.params?.name}` }] } }));
        }
        return res.end(JSON.stringify({ jsonrpc: "2.0", id: body.id, result: {} }));
      }
      res.writeHead(404);
      res.end();
    });
    await new Promise((resolve) => {
      mockUpstream.listen(0, "127.0.0.1", () => {
        const addr = mockUpstream.address();
        mockUpstreamUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((r) => server.close(r));
    await new Promise((r) => mockUpstream.close(r));
    await rm(tmpDir, { recursive: true, force: true });
  });

  let accountId = "";
  const password = "password123";
  const username = "oauth_tester";
  let clientId = "";
  let accessToken = "";
  let refreshToken = "";

  it("1. Discovery endpoints return RFC 9728 & RFC 8414 metadata", async () => {
    const r1 = await fetch(`${baseUrl}/.well-known/oauth-protected-resource/mcp/test123`);
    assert.equal(r1.status, 200);
    const prm = await r1.json();
    assert.equal(prm.resource, `${baseUrl}/mcp/test123`);

    const r2 = await fetch(`${baseUrl}/.well-known/oauth-authorization-server`);
    assert.equal(r2.status, 200);
    const as = await r2.json();
    assert.deepEqual(as.code_challenge_methods_supported, ["S256"]);
    assert.ok(as.registration_endpoint.endsWith("/api/oauth/register"));
  });

  it("2. Unauthenticated /mcp returns 401 with WWW-Authenticate resource_metadata", async () => {
    const res = await fetch(`${baseUrl}/mcp/test123`, { method: "POST", body: JSON.stringify({ password }) });
    assert.equal(res.status, 401);
    const www = res.headers.get("www-authenticate") || "";
    assert.match(www, /Bearer resource_metadata=/);
  });

  it("3. Inbound OAuth 2.1 DCR + PKCE S256 + single-use code + refresh + revoke", async () => {
    // Register hub account
    const regAcc = await fetch(`${baseUrl}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    assert.equal(regAcc.status, 200);
    accountId = (await regAcc.json()).accountId;

    // DCR
    const dcr = await fetch(`${baseUrl}/api/oauth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client_name: "Test Client", redirect_uris: ["http://127.0.0.1:9999/cb"] }),
    });
    assert.equal(dcr.status, 201);
    clientId = (await dcr.json()).client_id;

    // Approve with PKCE
    const pkce = generatePkcePair();
    const appRes = await fetch(`${baseUrl}/api/oauth/authorize-approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        password,
        client_id: clientId,
        redirect_uri: "http://127.0.0.1:9999/cb",
        code_challenge: pkce.codeChallenge,
        code_challenge_method: "S256",
        scope: "mcp",
        ttl_seconds: 3600,
      }),
    });
    assert.equal(appRes.status, 200);
    const { code } = await appRes.json();
    assert.ok(code);

    // Wrong verifier rejected
    const badTok = await fetch(`${baseUrl}/api/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: "http://127.0.0.1:9999/cb",
        client_id: clientId,
        code_verifier: "wrong_verifier_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      }),
    });
    assert.equal(badTok.status, 400);

    // Reusing consumed code rejected (single-use)
    const reuseTok = await fetch(`${baseUrl}/api/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: "http://127.0.0.1:9999/cb",
        client_id: clientId,
        code_verifier: pkce.codeVerifier,
      }),
    });
    assert.equal(reuseTok.status, 400);

    // Get fresh code & exchange properly
    const appRes2 = await fetch(`${baseUrl}/api/oauth/authorize-approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        password,
        client_id: clientId,
        redirect_uri: "http://127.0.0.1:9999/cb",
        code_challenge: pkce.codeChallenge,
        code_challenge_method: "S256",
        scope: "mcp",
        ttl_seconds: 3600,
      }),
    });
    const { code: code2 } = await appRes2.json();
    const tokRes = await fetch(`${baseUrl}/api/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: code2,
        redirect_uri: "http://127.0.0.1:9999/cb",
        client_id: clientId,
        code_verifier: pkce.codeVerifier,
      }),
    });
    assert.equal(tokRes.status, 200);
    const tokJson = await tokRes.json();
    accessToken = tokJson.access_token;
    refreshToken = tokJson.refresh_token;
    assert.ok(accessToken.startsWith("hub_at_"));
    assert.ok(refreshToken.startsWith("hub_rt_"));

    // Call /mcp/:accountId with OAuth Bearer token
    const mcpRes = await fetch(`${baseUrl}/mcp/${accountId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
    });
    assert.equal(mcpRes.status, 200);

    // Refresh token rotation
    const refRes = await fetch(`${baseUrl}/api/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grant_type: "refresh_token", refresh_token: refreshToken }),
    });
    assert.equal(refRes.status, 200);
    const refJson = await refRes.json();
    assert.notEqual(refJson.access_token, accessToken);
    accessToken = refJson.access_token;

    // Revoke token
    const revRes = await fetch(`${baseUrl}/api/oauth/revoke`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: accessToken }),
    });
    assert.equal(revRes.status, 200);

    const afterRev = await fetch(`${baseUrl}/mcp/${accountId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "initialize", params: {} }),
    });
    assert.equal(afterRev.status, 401);
  });

  it("4. Outbound OAuth 2.1 Client connects to upstream and auto-refreshes on 401", async () => {
    // Issue a fresh inbound token
    const pkce = generatePkcePair();
    const dcr = await (await fetch(`${baseUrl}/api/oauth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client_name: "Outbound Tester", redirect_uris: ["http://127.0.0.1:9999/cb"] }),
    })).json();
    const { code } = await (await fetch(`${baseUrl}/api/oauth/authorize-approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        password,
        client_id: dcr.client_id,
        redirect_uri: "http://127.0.0.1:9999/cb",
        code_challenge: pkce.codeChallenge,
        code_challenge_method: "S256",
        ttl_seconds: 3600,
      }),
    })).json();
    const { access_token } = await (await fetch(`${baseUrl}/api/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grant_type: "authorization_code",
        code,
        redirect_uri: "http://127.0.0.1:9999/cb",
        client_id: dcr.client_id,
        code_verifier: pkce.codeVerifier,
      }),
    })).json();

    // Add connector
    const addConn = await fetch(`${baseUrl}/api/account/${accountId}/connectors`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${password}` },
      body: JSON.stringify({ name: "MockUp", prefix: "up", url: `${mockUpstreamUrl}/mcp`, authType: "oauth" }),
    });
    assert.equal(addConn.status, 201);
    const conn = await addConn.json();

    // Start outbound OAuth
    const startRes = await fetch(`${baseUrl}/api/account/${accountId}/connectors/${conn.id}/oauth/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${password}` },
      body: JSON.stringify({ password }),
    });
    assert.equal(startRes.status, 200);
    const { authorizeUrl } = await startRes.json();
    const authU = new URL(authorizeUrl);
    const state = authU.searchParams.get("state");
    assert.ok(state);

    // Simulate callback
    const cbRes = await fetch(`${baseUrl}/api/oauth/connector-callback?code=mock_code_1&state=${encodeURIComponent(state)}`);
    assert.equal(cbRes.status, 200);

    // Call tools/list via Hub -> mockUpstream returns 401 on up_at_1, Hub auto-refreshes to up_at_2 and succeeds!
    const toolsRes = await fetch(`${baseUrl}/mcp/${accountId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${access_token}` },
      body: JSON.stringify({ jsonrpc: "2.0", id: 10, method: "tools/list", params: {} }),
    });
    assert.equal(toolsRes.status, 200);
    const toolsJson = await toolsRes.json();
    assert.equal(toolsJson.result.tools.length, 1);
    assert.equal(toolsJson.result.tools[0].name, "up__ping");

    // Call tools/call via Hub -> exercises executeBackendTool + account token refresh wiring
    const callRes = await fetch(`${baseUrl}/mcp/${accountId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${access_token}` },
      body: JSON.stringify({ jsonrpc: "2.0", id: 11, method: "tools/call", params: { name: "up__ping", arguments: {} } }),
    });
    assert.equal(callRes.status, 200);
    const callJson = await callRes.json();
    assert.equal(callJson.result.content[0].text, "pong:ping");

    assert.ok(upstreamObservedHeaders.length >= 6);
    for (const h of upstreamObservedHeaders) {
      assert.equal(h.ngrokSkip, "1", `Missing ngrok-skip-browser-warning on ${h.path}`);
      assert.equal(h.userAgent, "mcp-hub/1.0", `Missing User-Agent on ${h.path}`);
    }
  });

  it("5. Legacy ?k= token is rejected (OAuth 2.1 only)", async () => {
    const regRes = await fetch(`${baseUrl}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: `legacy_${Date.now()}`, password: "legacy_pass_123" }),
    });
    assert.equal(regRes.status, 200);
    const { accountId, mcpKey } = await regRes.json();
    assert.ok(mcpKey);

    const blockedRes = await fetch(`${baseUrl}/mcp/${accountId}?k=${encodeURIComponent(mcpKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
    });
    assert.equal(blockedRes.status, 401);
  });

  it("6. Generic /mcp and /mcp/ endpoints work with OAuth 2.1 without accountId in URL", async () => {
    const unauth = await fetch(`${baseUrl}/mcp/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
    });
    assert.equal(unauth.status, 401);
    const wwwAuth = unauth.headers.get("www-authenticate") || "";
    assert.ok(wwwAuth.includes(`${baseUrl}/.well-known/oauth-protected-resource/mcp/`));

    const metaRes = await fetch(`${baseUrl}/.well-known/oauth-protected-resource/mcp/`);
    assert.equal(metaRes.status, 200);
    const meta = await metaRes.json();
    assert.equal(meta.resource, `${baseUrl}/mcp/`);

    const username = `rootmcp_${Date.now()}`;
    const password = "rootmcp_pass_123";
    await fetch(`${baseUrl}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const dcr = await (await fetch(`${baseUrl}/api/oauth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client_name: "Root MCP Client", redirect_uris: ["http://127.0.0.1:47831/callback"] }),
    })).json();

    const { randomBytes, createHash } = await import("node:crypto");
    const verifier = randomBytes(32).toString("base64url");
    const challenge = createHash("sha256").update(verifier).digest("base64url");
    const { code } = await (await fetch(`${baseUrl}/api/oauth/authorize-approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        password,
        client_id: dcr.client_id,
        redirect_uri: "http://127.0.0.1:47831/callback",
        code_challenge: challenge,
        code_challenge_method: "S256",
        scope: "mcp",
        resource: `${baseUrl}/mcp/`,
        state: "root_state_1",
      }),
    })).json();

    const tok = await (await fetch(`${baseUrl}/api/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        client_id: dcr.client_id,
        redirect_uri: "http://127.0.0.1:47831/callback",
        code_verifier: verifier,
      }),
    })).json();
    assert.ok(tok.access_token);

    for (const endpoint of [`${baseUrl}/mcp/`, `${baseUrl}/mcp`]) {
      const mcpRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${tok.access_token}` },
        body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "initialize", params: {} }),
      });
      assert.equal(mcpRes.status, 200);
      const json = await mcpRes.json();
      assert.equal(json.result.serverInfo.name, "mcp-hub");
    }
  });

  it("7. authorize-approve returns redirectUrl with code & state; DCR without client_name, custom scheme & Basic auth work", async () => {
    const dcrRes = await fetch(`${baseUrl}/api/oauth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        redirect_uris: ["cursor://anysphere.cursor-retrieval/oauth/callback?src=cursor"],
        token_endpoint_auth_method: "client_secret_basic",
      }),
    });
    assert.equal(dcrRes.status, 201);
    const dcr = await dcrRes.json();
    assert.ok(dcr.client_id);
    assert.ok(dcr.client_secret);

    const authPageRes = await fetch(`${baseUrl}/oauth/authorize?client_id=${encodeURIComponent(dcr.client_id)}&redirect_uri=${encodeURIComponent("cursor://anysphere.cursor-retrieval/oauth/callback?src=cursor")}`);
    assert.equal(authPageRes.status, 200);
    const html = await authPageRes.text();
    assert.match(html, /\/app\.js/);

    const pkce = generatePkcePair();
    const approveRes = await fetch(`${baseUrl}/api/oauth/authorize-approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        password,
        client_id: dcr.client_id,
        redirect_uri: "cursor://anysphere.cursor-retrieval/oauth/callback?src=cursor",
        response_type: "code",
        code_challenge: pkce.codeChallenge,
        code_challenge_method: "S256",
        state: "cur_state_99",
      }),
    });
    assert.equal(approveRes.status, 200);
    const approveJson = await approveRes.json();
    assert.ok(approveJson.code);
    assert.ok(approveJson.redirectUrl);
    const cbUrl = new URL(approveJson.redirectUrl);
    assert.equal(cbUrl.protocol, "cursor:");
    assert.equal(cbUrl.searchParams.get("src"), "cursor");
    assert.equal(cbUrl.searchParams.get("code"), approveJson.code);
    assert.equal(cbUrl.searchParams.get("state"), "cur_state_99");

    // Wrong Basic secret fails with 401 invalid_client
    const badBasic = Buffer.from(`${dcr.client_id}:wrong_secret`).toString("base64");
    const badTokRes = await fetch(`${baseUrl}/api/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${badBasic}`,
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: approveJson.code,
        redirect_uri: "cursor://anysphere.cursor-retrieval/oauth/callback?src=cursor",
        code_verifier: pkce.codeVerifier,
      }),
    });
    assert.equal(badTokRes.status, 401);

    // Correct Basic auth succeeds
    const goodBasic = Buffer.from(`${dcr.client_id}:${dcr.client_secret}`).toString("base64");
    const goodTokRes = await fetch(`${baseUrl}/api/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${goodBasic}`,
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: approveJson.code,
        redirect_uri: "cursor://anysphere.cursor-retrieval/oauth/callback?src=cursor",
        code_verifier: pkce.codeVerifier,
      }),
    });
    assert.equal(goodTokRes.status, 200);
    const tokJson = await goodTokRes.json();
    assert.ok(tokJson.access_token);
  });
});
