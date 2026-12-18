import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SNAPSHOT_PATH = path.join(__dirname, "registry-snapshot.json");
const REGISTRY_API_URL = "https://registry.modelcontextprotocol.io/v0/servers";

export const FEATURED_MCP_CATALOG = [
  {
    id: "anthropic-mcp-everything",
    registryName: "io.modelcontextprotocol/everything",
    name: "Anthropic Reference Everything",
    prefix: "mcp_ref",
    category: "Anthropic & Reference",
    url: "https://remote.mcpservers.org/everything/mcp",
    authType: "none",
    description: "Official Anthropic Model Context Protocol reference server exercising prompts, resources, tools, and sampling.",
    docsUrl: "https://github.com/modelcontextprotocol/servers",
    logoUrl: "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "anthropic-fetch",
    registryName: "io.modelcontextprotocol/fetch",
    name: "Anthropic Web Fetch",
    prefix: "fetch",
    category: "Anthropic & Reference",
    url: "https://remote.mcpservers.org/fetch/mcp",
    authType: "none",
    description: "Official Anthropic MCP server to fetch web pages and convert HTML into clean, LLM-ready Markdown.",
    docsUrl: "https://github.com/modelcontextprotocol/servers/tree/main/src/fetch",
    logoUrl: "https://www.google.com/s2/favicons?domain=anthropic.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "anthropic-sequential-thinking",
    registryName: "io.modelcontextprotocol/sequentialthinking",
    name: "Anthropic Sequential Thinking",
    prefix: "thinking",
    category: "Anthropic & Reference",
    url: "https://remote.mcpservers.org/sequentialthinking/mcp",
    authType: "none",
    description: "Official Anthropic dynamic, reflective problem-solving and multi-step reasoning MCP server.",
    docsUrl: "https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking",
    logoUrl: "https://www.google.com/s2/favicons?domain=claude.ai&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "anthropic-memory",
    registryName: "io.modelcontextprotocol/memory",
    name: "Anthropic Knowledge Graph Memory",
    prefix: "memory",
    category: "Anthropic & Reference",
    url: "https://remote.mcpservers.org/memory/mcp",
    authType: "none",
    description: "Official Anthropic persistent knowledge graph memory server for Claude and MCP agents.",
    docsUrl: "https://github.com/modelcontextprotocol/servers/tree/main/src/memory",
    logoUrl: "https://www.google.com/s2/favicons?domain=claude.ai&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "github",
    registryName: "com.github/github-mcp-server",
    name: "GitHub Official MCP",
    prefix: "github",
    category: "Developer Tools",
    url: "https://api.githubcopilot.com/mcp/",
    authType: "oauth",
    description: "Official GitHub MCP server for repositories, issues, pull requests, code search, and Actions.",
    docsUrl: "https://github.com/github/github-mcp-server",
    logoUrl: "https://www.google.com/s2/favicons?domain=github.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "linear",
    registryName: "app.linear/linear",
    name: "Linear",
    prefix: "linear",
    category: "Project Management",
    url: "https://mcp.linear.app/mcp",
    authType: "oauth",
    description: "Official Linear MCP server for issue tracking, sprint cycles, roadmaps, and team workflows.",
    docsUrl: "https://linear.app/docs/mcp",
    logoUrl: "https://www.google.com/s2/favicons?domain=linear.app&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "notion",
    registryName: "com.notion/notion",
    name: "Notion",
    prefix: "notion",
    category: "Productivity & CRM",
    url: "https://mcp.notion.com/mcp",
    authType: "oauth",
    description: "Official Notion MCP server to search, create, and update workspace pages, databases, and wikis.",
    docsUrl: "https://developers.notion.com/docs/mcp",
    logoUrl: "https://www.google.com/s2/favicons?domain=notion.so&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "stripe",
    registryName: "com.stripe/stripe",
    name: "Stripe",
    prefix: "stripe",
    category: "Payments & Finance",
    url: "https://mcp.stripe.com",
    authType: "oauth",
    description: "Official Stripe MCP server for customers, invoices, subscriptions, payment intents, and billing.",
    docsUrl: "https://docs.stripe.com/mcp",
    logoUrl: "https://www.google.com/s2/favicons?domain=stripe.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "cloudflare",
    registryName: "com.cloudflare/cloudflare",
    name: "Cloudflare",
    prefix: "cloudflare",
    category: "Cloud & Infrastructure",
    url: "https://docs.mcp.cloudflare.com/mcp",
    authType: "oauth",
    description: "Official Cloudflare MCP server for Workers, KV, R2, D1, DNS records, and developer docs.",
    docsUrl: "https://developers.cloudflare.com/agents/model-context-protocol/",
    logoUrl: "https://www.google.com/s2/favicons?domain=cloudflare.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "sentry",
    registryName: "io.sentry/sentry",
    name: "Sentry",
    prefix: "sentry",
    category: "Observability & Security",
    url: "https://mcp.sentry.dev/mcp",
    authType: "oauth",
    description: "Official Sentry MCP server to inspect production stack traces, error groups, and releases.",
    docsUrl: "https://docs.sentry.io/product/sentry-mcp/",
    logoUrl: "https://www.google.com/s2/favicons?domain=sentry.io&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "neon",
    registryName: "tech.neon/neon",
    name: "Neon Postgres",
    prefix: "neon",
    category: "Databases",
    url: "https://mcp.neon.tech/mcp",
    authType: "oauth",
    description: "Official Neon serverless Postgres MCP server for branches, SQL queries, and migrations.",
    docsUrl: "https://neon.tech/docs/ai/neon-mcp-server",
    logoUrl: "https://www.google.com/s2/favicons?domain=neon.tech&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "supabase",
    registryName: "com.supabase/supabase",
    name: "Supabase",
    prefix: "supabase",
    category: "Databases",
    url: "https://mcp.supabase.com/mcp",
    authType: "oauth",
    description: "Official Supabase MCP server for Postgres schema, SQL execution, Edge Functions, and Auth.",
    docsUrl: "https://supabase.com/docs/guides/getting-started/mcp",
    logoUrl: "https://www.google.com/s2/favicons?domain=supabase.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "figma",
    registryName: "com.figma/figma",
    name: "Figma Dev Mode",
    prefix: "figma",
    category: "Developer Tools",
    url: "https://mcp.figma.com/mcp",
    authType: "oauth",
    description: "Official Figma MCP server for design tokens, component specs, frames, and layout context.",
    docsUrl: "https://help.figma.com/hc/en-us/articles/32132100833559",
    logoUrl: "https://www.google.com/s2/favicons?domain=figma.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "slack",
    registryName: "com.slack/slack",
    name: "Slack",
    prefix: "slack",
    category: "Productivity & CRM",
    url: "https://mcp.slack.com/mcp",
    authType: "oauth",
    description: "Official Slack MCP server for channels, threads, workspace search, and team messaging.",
    docsUrl: "https://api.slack.com",
    logoUrl: "https://www.google.com/s2/favicons?domain=slack.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "atlassian",
    registryName: "com.atlassian/atlassian",
    name: "Atlassian Jira & Confluence",
    prefix: "atlassian",
    category: "Project Management",
    url: "https://mcp.atlassian.com/v1/sse",
    authType: "oauth",
    description: "Official Atlassian Rovo MCP server for Jira issues, boards, sprints, and Confluence pages.",
    docsUrl: "https://www.atlassian.com/blog/announcements/remote-mcp-server",
    logoUrl: "https://www.google.com/s2/favicons?domain=atlassian.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "asana",
    registryName: "com.asana/asana",
    name: "Asana",
    prefix: "asana",
    category: "Project Management",
    url: "https://mcp.asana.com/sse",
    authType: "oauth",
    description: "Official Asana MCP server for tasks, portfolios, project timelines, and workflows.",
    docsUrl: "https://developers.asana.com/docs/mcp-server",
    logoUrl: "https://www.google.com/s2/favicons?domain=asana.com&sz=128",
    official: true,
    featured: false,
  },
  {
    id: "intercom",
    registryName: "com.intercom/intercom",
    name: "Intercom",
    prefix: "intercom",
    category: "Customer Support",
    url: "https://mcp.intercom.com/mcp",
    authType: "oauth",
    description: "Official Intercom MCP server for customer conversations, support tickets, and help articles.",
    docsUrl: "https://developers.intercom.com/docs/guides/mcp",
    logoUrl: "https://www.google.com/s2/favicons?domain=intercom.com&sz=128",
    official: true,
    featured: false,
  },
  {
    id: "paypal",
    registryName: "com.paypal/paypal",
    name: "PayPal",
    prefix: "paypal",
    category: "Payments & Finance",
    url: "https://mcp.paypal.com/mcp",
    authType: "oauth",
    description: "Official PayPal MCP server for orders, payouts, invoicing, disputes, and transactions.",
    docsUrl: "https://developer.paypal.com/tools/mcp-server/",
    logoUrl: "https://www.google.com/s2/favicons?domain=paypal.com&sz=128",
    official: true,
    featured: false,
  },
  {
    id: "square",
    registryName: "com.squareup/square",
    name: "Square",
    prefix: "square",
    category: "Payments & Finance",
    url: "https://mcp.squareup.com/sse",
    authType: "oauth",
    description: "Official Square MCP server for POS catalog, orders, payments, and inventory management.",
    docsUrl: "https://developer.squareup.com/docs/mcp",
    logoUrl: "https://www.google.com/s2/favicons?domain=squareup.com&sz=128",
    official: true,
    featured: false,
  },
  {
    id: "hubspot",
    registryName: "com.hubspot/hubspot",
    name: "HubSpot CRM",
    prefix: "hubspot",
    category: "Productivity & CRM",
    url: "https://mcp.hubspot.com/anthropic",
    authType: "oauth",
    description: "Official HubSpot MCP server for CRM contacts, companies, deals, and pipeline insights.",
    docsUrl: "https://developers.hubspot.com/mcp",
    logoUrl: "https://www.google.com/s2/favicons?domain=hubspot.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "shopify",
    registryName: "com.shopify/dev-mcp",
    name: "Shopify Dev & Storefront",
    prefix: "shopify",
    category: "Payments & Finance",
    url: "https://mcp.shopify.com/mcp",
    authType: "oauth",
    description: "Official Shopify MCP server for GraphQL Admin API, storefront catalog, and Liquid docs.",
    docsUrl: "https://shopify.dev/docs/apps/build/dev-mcp",
    logoUrl: "https://www.google.com/s2/favicons?domain=shopify.com&sz=128",
    official: true,
    featured: false,
  },
  {
    id: "context7",
    registryName: "com.context7/context7",
    name: "Context7 Docs",
    prefix: "context7",
    category: "Developer Tools",
    url: "https://mcp.context7.com/mcp",
    authType: "none",
    description: "Up-to-date, version-specific library and framework documentation for AI coding agents.",
    docsUrl: "https://context7.com",
    logoUrl: "https://www.google.com/s2/favicons?domain=context7.com&sz=128",
    official: true,
    featured: true,
  },
  {
    id: "deepwiki",
    registryName: "com.deepwiki/deepwiki",
    name: "DeepWiki",
    prefix: "deepwiki",
    category: "Developer Tools",
    url: "https://mcp.deepwiki.com/mcp",
    authType: "none",
    description: "AI-indexed architecture documentation and Q&A for any public GitHub repository.",
    docsUrl: "https://deepwiki.com",
    logoUrl: "https://www.google.com/s2/favicons?domain=deepwiki.com&sz=128",
    official: true,
    featured: false,
  },
  {
    id: "custom_http",
    registryName: "custom/streamable-http",
    name: "Custom MCP Server",
    prefix: "custom",
    category: "Custom",
    url: "",
    authType: "oauth",
    description: "Connect any Streamable HTTP or SSE MCP endpoint with OAuth 2.1, Bearer token, or custom headers.",
    docsUrl: "https://modelcontextprotocol.io",
    logoUrl: "https://www.google.com/s2/favicons?domain=modelcontextprotocol.io&sz=128",
    official: true,
    featured: false,
  },
];

let cachedFullCatalog = null;
let cachedCategoryCounts = null;

function loadSnapshot() {
  try {
    const raw = readFileSync(SNAPSHOT_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getFullCatalog() {
  if (cachedFullCatalog) return cachedFullCatalog;
  const snapshot = loadSnapshot();
  const seenUrls = new Set();
  const seenIds = new Set();
  const merged = [];

  for (const item of FEATURED_MCP_CATALOG) {
    seenIds.add(item.id);
    if (item.url) seenUrls.add(item.url.toLowerCase());
    merged.push(item);
  }

  for (const item of snapshot) {
    if (!item || !item.id || seenIds.has(item.id)) continue;
    const normUrl = String(item.url || "").toLowerCase();
    if (normUrl && seenUrls.has(normUrl)) continue;
    seenIds.add(item.id);
    if (normUrl) seenUrls.add(normUrl);
    merged.push(item);
  }

  cachedFullCatalog = merged;
  return merged;
}

export function getCategoryCounts() {
  if (cachedCategoryCounts) return cachedCategoryCounts;
  const all = getFullCatalog();
  const counts = { all: all.length };
  for (const s of all) {
    const cat = s.category || "General & Utilities";
    counts[cat] = (counts[cat] || 0) + 1;
  }
  cachedCategoryCounts = counts;
  return counts;
}

export const MCP_CATALOG = FEATURED_MCP_CATALOG;

function makeLivePrefix(name) {
  const parts = String(name || "").split("/");
  const raw = (parts[1] || parts[0] || "mcp")
    .toLowerCase()
    .replace(/^mcp-|-mcp$|^server-|-server$/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return (raw || "mcp").slice(0, 24);
}

function inferLiveLogo(srv, remoteUrl) {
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
  return "https://www.google.com/s2/favicons?domain=modelcontextprotocol.io&sz=128";
}

export async function queryCatalog({ q = "", category = "all", page = 1, limit = 60 } = {}) {
  const all = getFullCatalog();
  const categories = getCategoryCounts();
  const safeLimit = Math.min(200, Math.max(12, Number(limit) || 60));
  const safePage = Math.max(1, Number(page) || 1);
  const query = String(q || "").trim().toLowerCase();
  const cat = String(category || "all").trim();

  let filtered = all;
  if (cat && cat !== "all") {
    filtered = filtered.filter((s) => s.category === cat);
  }
  if (query) {
    filtered = filtered.filter((s) => {
      const hay = `${s.name} ${s.registryName || ""} ${s.prefix} ${s.category} ${s.description} ${s.url}`.toLowerCase();
      return hay.includes(query);
    });
  }

  // If local snapshot has fewer than 10 matches for a search query, live-query official MCP Registry too!
  if (query && filtered.length < 10) {
    try {
      const liveUrl = new URL(REGISTRY_API_URL);
      liveUrl.searchParams.set("search", query);
      liveUrl.searchParams.set("limit", "40");
      liveUrl.searchParams.set("version", "latest");
      const res = await fetch(liveUrl.toString(), {
        headers: { "User-Agent": "mcp-hub/2.0" },
        signal: AbortSignal.timeout(4500),
      });
      if (res.ok) {
        const data = await res.json();
        const existingIds = new Set(filtered.map((x) => x.id));
        const existingUrls = new Set(filtered.map((x) => String(x.url || "").toLowerCase()));
        for (const item of data.servers || []) {
          const srv = item?.server;
          if (!srv?.name) continue;
          const remotes = Array.isArray(srv.remotes)
            ? srv.remotes.filter((r) => typeof r?.url === "string" && r.url.startsWith("https://"))
            : [];
          if (!remotes.length) continue;
          const remote = remotes.find((r) => r.type === "streamable-http") || remotes[0];
          const id = srv.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
          if (existingIds.has(id) || existingUrls.has(remote.url.toLowerCase())) continue;
          existingIds.add(id);
          existingUrls.add(remote.url.toLowerCase());
          const headers = Array.isArray(remote.headers) ? remote.headers : [];
          const authType = headers.some((h) => String(h.name || "").toLowerCase() === "authorization")
            ? "bearer"
            : headers.length > 0
            ? "header"
            : "oauth";
          const title = (srv.title || srv.name.split("/").pop() || srv.name).trim();
          filtered.push({
            id,
            registryName: srv.name,
            name: title,
            prefix: makeLivePrefix(srv.name),
            category: "Official Registry (Live)",
            url: remote.url,
            authType,
            authHeader: authType === "header" ? (headers[0]?.name || "X-API-Key") : "",
            description: (srv.description || `Official MCP Registry server: ${title}`).trim(),
            docsUrl: srv.websiteUrl || srv.repository?.url || "https://registry.modelcontextprotocol.io",
            logoUrl: inferLiveLogo(srv, remote.url),
            version: srv.version || "1.0.0",
            liveRegistry: true,
          });
        }
      }
    } catch {
      // Fallback gracefully to local snapshot if upstream registry is slow
    }
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const clampedPage = Math.min(safePage, totalPages);
  const offset = (clampedPage - 1) * safeLimit;
  const servers = filtered.slice(offset, offset + safeLimit);

  return {
    servers,
    total,
    totalCatalog: all.length,
    page: clampedPage,
    limit: safeLimit,
    totalPages,
    categories,
  };
}
