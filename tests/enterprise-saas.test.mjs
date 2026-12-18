import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const tmpDir = await mkdtemp(path.join(os.tmpdir(), "mcphub-saas-"));
const dataFile = path.join(tmpDir, "store.json");
process.env.HUB_DATA_FILE = dataFile;
process.env.HUB_ENCRYPTION_KEY = "test-master-encryption-key-for-aes-256-gcm";

const { handleRequest } = await import("../server.mjs");
const { encryptSecret, decryptSecret, isEncryptedSecret } = await import("../lib/crypto.mjs");
const { validateOutboundUrl, checkRateLimit } = await import("../lib/security.mjs");

let baseUrl = "";
let srv = null;

describe("Enterprise Multi-Tenant SaaS Security & Portability Suite", () => {
  before(async () => {
    srv = http.createServer(handleRequest);
    await new Promise((r) => srv.listen(0, "127.0.0.1", r));
    baseUrl = `http://127.0.0.1:${srv.address().port}`;
  });

  after(async () => {
    if (srv) await new Promise((r) => srv.close(r));
    await rm(tmpDir, { recursive: true, force: true });
  });

  it("1. AES-256-GCM encryption encrypts secrets at rest and decrypts cleanly", async () => {
    const raw = "ghp_super_secret_token_987654321";
    const cipher = encryptSecret(raw);
    assert.ok(isEncryptedSecret(cipher));
    assert.notEqual(cipher, raw);
    assert.equal(decryptSecret(cipher), raw);
    assert.equal(decryptSecret(raw), raw);
  });

  it("2. SSRF protection blocks localhost, private IPs, metadata endpoints, and non-HTTP schemes", async () => {
    for (const blocked of [
      "http://127.0.0.1:8080/mcp",
      "http://localhost:3000/mcp",
      "http://169.254.169.254/latest/meta-data/",
      "http://10.0.0.5/mcp",
      "http://192.168.1.10/mcp",
      "http://172.16.0.1/mcp",
      "file:///etc/passwd",
    ]) {
      await assert.rejects(() => validateOutboundUrl(blocked, { allowPrivate: false }));
    }
  });

  it("3. Rate limiter enforces sliding-window quotas", () => {
    const bucket = `test_bucket_${Date.now()}`;
    assert.equal(checkRateLimit(bucket, { limit: 2, windowMs: 60_000 }).allowed, true);
    assert.equal(checkRateLimit(bucket, { limit: 2, windowMs: 60_000 }).allowed, true);
    const third = checkRateLimit(bucket, { limit: 2, windowMs: 60_000 });
    assert.equal(third.allowed, false);
    assert.ok(third.retryAfterSec >= 1);
  });

  it("4. Global MCP Directory (/api/catalog) returns curated international servers", async () => {
    const res = await fetch(`${baseUrl}/api/catalog`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.ok(Array.isArray(data.servers));
    assert.ok(Array.isArray(data.servers) && data.servers.length >= 10);
    assert.ok(data.servers.some((s) => s.id === "github"));
    assert.ok(data.servers.some((s) => s.id === "linear"));
  });

  it("5. Stored connector secrets are encrypted on disk & never leaked via API", async () => {
    const reg = await (await fetch(`${baseUrl}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "tenant_alpha", password: "StrongPassword123!" }),
    })).json();
    assert.ok(reg.accountId);

    const secretToken = "sk_live_ultra_secret_bearer_token_42";
    const addRes = await fetch(`${baseUrl}/api/account/${reg.accountId}/connectors`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer StrongPassword123!" },
      body: JSON.stringify({
        name: "Stripe Prod",
        prefix: "stripe",
        url: "https://mcp.stripe.com",
        authType: "bearer",
        authValue: secretToken,
      }),
    });
    assert.equal(addRes.status, 201);
    const created = await addRes.json();
    assert.equal(created.authValue, undefined);
    assert.equal(created.hasAuthValue, true);

    // Inspect raw store.json on disk to ensure plaintext secret is NOT stored
    const rawDisk = await readFile(dataFile, "utf8");
    assert.ok(!rawDisk.includes(secretToken), "Plaintext secret must never be written to disk");
    assert.ok(rawDisk.includes("enc:v1:"), "Encrypted ciphertext prefix must be present on disk");
  });

  it("6. Multi-tenant isolation prevents Tenant B from accessing Tenant A workspace", async () => {
    const a = await (await fetch(`${baseUrl}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "tenant_one", password: "PasswordOne123!" }),
    })).json();
    const b = await (await fetch(`${baseUrl}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "tenant_two", password: "PasswordTwo123!" }),
    })).json();

    const crossRes = await fetch(`${baseUrl}/api/account/${a.accountId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer PasswordTwo123!" },
      body: JSON.stringify({ _password: "PasswordTwo123!" }),
    });
    assert.equal(crossRes.status, 401);
    assert.notEqual(a.accountId, b.accountId);
  });

  it("7. Portable JSON export/import and audit log work end-to-end", async () => {
    const user = await (await fetch(`${baseUrl}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "portable_user", password: "PortablePass123!" }),
    })).json();

    // Import connectors
    const impRes = await fetch(`${baseUrl}/api/account/${user.accountId}/import`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer PortablePass123!" },
      body: JSON.stringify({
        connectors: [
          { name: "Linear", prefix: "linear", url: "https://mcp.linear.app/mcp", authType: "oauth" },
          { name: "Notion", prefix: "notion", url: "https://mcp.notion.com/mcp", authType: "oauth" },
        ],
      }),
    });
    assert.equal(impRes.status, 200);
    const impData = await impRes.json();
    assert.equal(impData.imported, 2);

    // Export bundle
    const expRes = await fetch(`${baseUrl}/api/account/${user.accountId}/export`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer PortablePass123!" },
      body: JSON.stringify({}),
    });
    assert.equal(expRes.status, 200);
    const bundle = await expRes.json();
    assert.equal(bundle.schemaVersion, 1);
    assert.equal(bundle.connectors.length, 2);

    // Verify audit log captured import
    const accRes = await fetch(`${baseUrl}/api/account/${user.accountId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer PortablePass123!" },
      body: JSON.stringify({}),
    });
    const accData = await accRes.json();
    assert.ok(Array.isArray(accData.auditLogs) && accData.auditLogs.length >= 1);
    assert.equal(accData.auditLogs[0].type, "connectors_imported");
  });
});
