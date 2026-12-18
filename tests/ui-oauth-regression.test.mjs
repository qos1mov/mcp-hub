process.env.HUB_ALLOW_PRIVATE_URLS = "true";
import test from "node:test";
import assert from "node:assert/strict";
import { readFile, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import http from "node:http";

const tmpDir = await mkdtemp(path.join(os.tmpdir(), "mcphub-ui-"));
process.env.HUB_DATA_FILE = path.join(tmpDir, "store.json");

const { handleRequest } = await import("../server.mjs");

test("UI & OAuth 2.1 Connector Status Regression Suite", async (t) => {
  const srv = http.createServer(handleRequest);
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const hubOrigin = `http://127.0.0.1:${srv.address().port}`;
  t.after(async () => {
    srv.close();
    await rm(tmpDir, { recursive: true, force: true });
  });

  await t.test("1. Pure black (#000000), 0px border-radius, hidden scrollbars & 48px topbar in HTML/CSS", async () => {
    const html = await readFile("public/index.html", "utf8");
    const authHtml = await readFile("public/authorize.html", "utf8");
    const css = await readFile("public/styles.css", "utf8");

    assert.ok(html.includes("#000000"), "index.html must use #000000");
    assert.ok(!html.includes("ambient-grid") && !html.includes("ambient-glow"), "No ambient grid/glow");
    assert.ok(authHtml.includes("#000000"), "authorize.html must use #000000");
    assert.ok(css.includes("border-radius: 0px !important"), "Must enforce 0px border-radius");
    assert.ok(css.includes("appearance: none !important"), "Must enforce appearance: none");
    assert.ok(css.includes("scrollbar-width: none !important"), "Must hide scrollbars");
    assert.ok(css.includes("height: 48px"), "Topbar must be 48px");
  });

  await t.test("2. /api/account and /api/login return oauthConnected & oauthClientId without leaking secrets", async () => {
    const regRes = await fetch(`${hubOrigin}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: `u_${Date.now()}`, password: "Password123!" }),
    });
    assert.equal(regRes.status, 200);
    const acc = await regRes.json();

    const addRes = await fetch(`${hubOrigin}/api/account/${acc.accountId}/connectors`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer Password123!" },
      body: JSON.stringify({
        name: "GitHub MCP",
        prefix: "github",
        url: "https://api.githubcopilot.com/mcp/",
        authType: "none",
      }),
    });
    assert.equal(addRes.status, 201);
    const created = await addRes.json();
    assert.equal(created.oauthConnected, false);
    assert.equal(created.oauthClientId, null);

    const { updateConnectorOAuth } = await import("../lib/store.mjs");
    await updateConnectorOAuth(acc.accountId, created.id, {
      accessToken: "at_test_123",
      refreshToken: "rt_test_456",
      clientId: "cid_github_789",
    });

    const loginRes = await fetch(`${hubOrigin}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: acc.username, password: "Password123!" }),
    });
    assert.equal(loginRes.status, 200);
    const loginData = await loginRes.json();
    const conn = loginData.connectors.find((c) => c.id === created.id);
    assert.equal(conn.oauthConnected, true);
    assert.equal(conn.oauthClientId, "cid_github_789");
    assert.equal(conn.oauth.accessToken, undefined, "accessToken must never leak to frontend");

    const accRes = await fetch(`${hubOrigin}/api/account/${acc.accountId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ _password: "Password123!" }),
    });
    assert.equal(accRes.status, 200);
    const accData = await accRes.json();
    const conn2 = accData.connectors.find((c) => c.id === created.id);
    assert.equal(conn2.oauthConnected, true);
    assert.equal(conn2.oauthClientId, "cid_github_789");
  });

  await t.test("3. Frontend app.js supports Global Directory, i18n, OAuth 2.1 connect & Export/Import", async () => {
    const js = await readFile("public/app.js", "utf8");
    assert.ok(js.includes("OAuth ✓"), "OAuth checkmark badge present");
    assert.ok(js.includes("Connect OAuth"), "Connect OAuth action present");
    assert.ok(js.includes("MCP Directory"), "Global MCP Directory tab present");
    assert.ok(js.includes("/api/catalog"), "Catalog API integration present");
    assert.ok(js.includes("/export") && js.includes("/import"), "Portable JSON export/import present");
  });
});
