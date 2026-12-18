import { writeFile, readFile, mkdir } from "node:fs/promises";
import path from "node:path";

const REGISTRY_BASE = "https://registry.modelcontextprotocol.io/v0/servers";

function inferCategory(name, title, desc) {
  const text = `${name} ${title} ${desc}`.toLowerCase();
  if (/(github|gitlab|bitbucket|git|code|repo|sdk|api|developer|cli|dev|compiler|lint|debug|cursor|vscode|ide|docs|documentation|openapi|swagger|graphql)/.test(text)) return "Developer Tools";
  if (/(postgres|mysql|sqlite|mongo|redis|supabase|neon|planetscale|database|sql|query|warehouse|snowflake|bigquery|clickhouse|turso|prisma|drizzle)/.test(text)) return "Databases";
  if (/(aws|azure|gcp|google cloud|cloudflare|vercel|netlify|docker|kubernetes|k8s|terraform|deploy|cloud|infra|server|linux|ssh|helm|nginx)/.test(text)) return "Cloud & Infrastructure";
  if (/(stripe|paypal|square|payment|invoice|billing|finance|crypto|trading|stock|bank|accounting|plaid|shopify|commerce|ecommerce)/.test(text)) return "Payments & Finance";
  if (/(linear|jira|asana|trello|monday|clickup|project|sprint|issue|task|agile|roadmap|product)/.test(text)) return "Project Management";
  if (/(notion|slack|discord|telegram|email|gmail|calendar|drive|sheets|docs|airtable|confluence|workspace|productivity|notes|wiki|crm|hubspot|salesforce)/.test(text)) return "Productivity & CRM";
  if (/(sentry|datadog|grafana|prometheus|new relic|observability|monitoring|log|trace|alert|metric|incident|pagerduty|security|auth|oauth|vault|secret|pentest|vulnerability|cve|firewall|compliance|soc2)/.test(text)) return "Observability & Security";
  if (/(search|scrape|crawl|browser|playwright|puppeteer|firecrawl|tavily|exa|perplexity|web|fetch|news|weather|maps)/.test(text)) return "Web & Search";
  if (/(intercom|zendesk|support|helpdesk|customer|ticket|chat|voice|twilio|call)/.test(text)) return "Customer Support";
  if (/(ai|llm|agent|memory|vector|embedding|rag|huggingface|openai|anthropic|claude|gemini|model|inference|eval|prompt)/.test(text)) return "AI & Agents";
  return "General & Utilities";
}

function makePrefix(name) {
  const parts = String(name || "").split("/");
  const raw = (parts[1] || parts[0] || "mcp")
    .toLowerCase()
    .replace(/^mcp-|-mcp$|^server-|-server$/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return (raw || "mcp").slice(0, 24);
}

function inferLogo(srv, remoteUrl) {
  if (Array.isArray(srv.icons) && srv.icons.length > 0) {
    const valid = srv.icons.find((i) => typeof i?.src === "string" && i.src.startsWith("https://"));
    if (valid) return valid.src;
  }
  const targetUrl = srv.websiteUrl || remoteUrl || "";
  try {
    const u = new URL(targetUrl);
    const host = u.hostname.replace(/^www\./, "");
    if (host && host.includes(".")) {
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=128`;
    }
  } catch {}
  return "";
}

function inferAuthType(remote) {
  const headers = Array.isArray(remote?.headers) ? remote.headers : [];
  if (headers.some((h) => String(h.name || "").toLowerCase() === "authorization")) return "bearer";
  if (headers.length > 0) return "header";
  return "oauth";
}

async function run() {
  const outPath = path.resolve("lib/registry-snapshot.json");
  let existing = [];
  try {
    existing = JSON.parse(await readFile(outPath, "utf8"));
  } catch {}
  const map = new Map(existing.map((s) => [s.id, s]));

  const maxPages = Number(process.env.SYNC_PAGES || 10);
  let cursor = process.env.SYNC_CURSOR || "";
  let fetchedPages = 0;

  for (let i = 0; i < maxPages; i++) {
    const url = new URL(REGISTRY_BASE);
    url.searchParams.set("limit", "100");
    url.searchParams.set("version", "latest");
    if (cursor) url.searchParams.set("cursor", cursor);

    const res = await fetch(url.toString(), {
      headers: { "User-Agent": "mcp-hub/2.0" },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data.servers) ? data.servers : [];
    if (!list.length) break;

    for (const item of list) {
      const srv = item?.server;
      if (!srv?.name) continue;
      const remotes = Array.isArray(srv.remotes)
        ? srv.remotes.filter((r) => typeof r?.url === "string" && r.url.startsWith("https://"))
        : [];
      if (!remotes.length) continue;
      const remote = remotes.find((r) => r.type === "streamable-http") || remotes[0];
      const title = (srv.title || srv.name.split("/").pop() || srv.name).trim();
      const desc = (srv.description || "").trim();
      const authType = inferAuthType(remote);
      const customHeader = authType === "header" ? (remote.headers?.[0]?.name || "X-API-Key") : "";
      const id = srv.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");

      map.set(id, {
        id,
        registryName: srv.name,
        name: title,
        prefix: makePrefix(srv.name),
        category: inferCategory(srv.name, title, desc),
        url: remote.url,
        authType,
        authHeader: customHeader,
        description: desc || `Official MCP server for ${title}.`,
        docsUrl: srv.websiteUrl || srv.repository?.url || "https://registry.modelcontextprotocol.io",
        logoUrl: inferLogo(srv, remote.url),
        version: srv.version || "1.0.0",
        featured: false,
      });
    }

    fetchedPages++;
    cursor = data?.metadata?.nextCursor || "";
    if (!cursor) break;
  }

  const all = Array.from(map.values());
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, JSON.stringify(all, null, 2));
  console.log(JSON.stringify({ fetchedPages, totalStored: all.length, nextCursor: cursor }));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
