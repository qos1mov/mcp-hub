# MCP Hub — Universal Multi-Tenant OAuth 2.1 MCP Gateway

**MCP Hub** aggregates multiple remote [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) servers behind **one clean, OAuth 2.1 + PKCE protected Streamable HTTP endpoint** (`/mcp/`). Connect **Claude Desktop**, **Cursor**, **VS Code**, or **ChatGPT** once, and manage all upstream tools, schemas, OAuth tokens, and encrypted secrets from a unified control plane.

## Key Capabilities

- **Multi-Tenant Workspaces**: Isolated per-user workspaces with salted `scrypt` password hashing and automatic legacy hash migration.
- **Full OAuth 2.1 + PKCE (S256) Server & Client**:
  - **Inbound (AI Clients → MCP Hub)**: RFC 9728 Protected Resource Metadata, RFC 8414 Authorization Server Metadata, RFC 7591 Dynamic Client Registration (DCR), PKCE S256 verification, refresh token rotation, and RFC 7009 token revocation.
  - **Outbound (MCP Hub → Upstream MCP Servers)**: Automatic OAuth metadata discovery, dynamic client registration, PKCE authorization, and transparent token refresh on HTTP `401`.
- **AES-256-GCM Encryption at Rest**: All upstream Bearer tokens, custom API headers, and OAuth access/refresh tokens & client secrets are encrypted at rest with authenticated AES-256-GCM (`enc:v1:...`).
- **SSRF & Abuse Protection**: Outbound URL validator blocks loopback, link-local, private RFC 1918 / IPv6 ranges, cloud metadata endpoints (`169.254.169.254`), and DNS rebinding targets, paired with sliding-window rate limiting on auth & OAuth endpoints.
- **Global MCP Server Directory**: Curated one-click templates for GitHub, Linear, Notion, Stripe, Cloudflare, Sentry, Asana, Intercom, PayPal, Square, Neon, Supabase, Context7, DeepWiki, and any custom Streamable HTTP / SSE server.
- **Per-Tool Schema Overrides & Custom Aliases**: Rename tools, remove prefixes (`exactName`), rewrite descriptions, customize JSON Schema parameters, set default/fixed arguments, or disable individual tools without modifying upstream servers.
- **Live JSON-RPC 2.0 Inspector**: Test `tools/list` and `tools/call` directly in the browser with sample payload generation and latency metrics.
- **Portable Workspace Export / Import & Audit Log**: Export/import connector configurations as JSON and inspect recent tool calls, OAuth grants, and configuration events.

## Quick Start

```bash
git clone https://github.com/qos1mov/mcp-hub.git
cd mcp-hub
npm start
```

Open `http://localhost:8787`, create a workspace account, add upstream MCP servers from the **MCP Directory**, and copy your `/mcp/` endpoint into your AI client.

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | HTTP server port (default: `8787`) |
| `HUB_ENCRYPTION_KEY` | Recommended | Master key for AES-256-GCM encryption of stored connector & OAuth secrets |
| `HUB_OAUTH_SECRET` | Recommended | Secret used for OAuth state signing and key derivation fallback |
| `UPSTASH_REDIS_REST_URL` | Optional | Upstash Redis REST URL for persistent serverless state (Vercel) |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Upstash Redis REST token |
| `HUB_DATA_FILE` | Optional | Local JSON persistence path when Redis is not configured (default: `data/store.json`) |
| `HUB_ALLOW_PRIVATE_URLS` | Optional | Set to `"true"` only in local development/testing to allow `127.0.0.1` / private network MCP servers |

## AI Client Configuration

### Claude Desktop (`claude_desktop_config.json`)
```json
{
  "mcpServers": {
    "mcp-hub": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://your-domain.com/mcp/"]
    }
  }
}
```

### Cursor (`.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "mcp-hub": {
      "url": "https://your-domain.com/mcp/"
    }
  }
}
```

### VS Code (`.vscode/mcp.json`)
```json
{
  "servers": {
    "mcp-hub": {
      "type": "http",
      "url": "https://your-domain.com/mcp/"
    }
  }
}
```

## Running Tests

```bash
npm test
```
