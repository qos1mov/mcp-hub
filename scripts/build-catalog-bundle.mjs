import { writeFile } from "node:fs/promises";
import path from "node:path";
import { getFullCatalog, getCategoryCounts } from "../lib/catalog.mjs";

const all = getFullCatalog();
const categories = getCategoryCounts();

// Popularity & quality scoring so the world's most used MCP servers appear first!
const TOP_DOMAINS = [
  "anthropic.com", "claude.ai", "github.com", "linear.app", "notion.so",
  "stripe.com", "cloudflare.com", "sentry.io", "neon.tech", "supabase.com",
  "figma.com", "slack.com", "atlassian.com", "asana.com", "intercom.com",
  "paypal.com", "squareup.com", "hubspot.com", "shopify.com", "context7.com",
  "deepwiki.com", "google.com", "openai.com", "vercel.com", "netlify.com",
  "aws.amazon.com", "azure.microsoft.com", "cloud.google.com", "docker.com",
  "mongodb.com", "redis.io", "postgres.org", "prisma.io", "planetscale.com",
  "datadoghq.com", "grafana.com", "twilio.com", "zendesk.com", "airtable.com",
  "jira.com", "confluence.com", "gitlab.com", "bitbucket.org", "exa.ai",
  "tavily.com", "firecrawl.dev", "perplexity.ai", "huggingface.co", "apify.com"
];

function scoreServer(s) {
  let score = 0;
  if (s.official) score += 10000;
  if (s.featured) score += 5000;
  const hay = `${s.registryName || ""} ${s.name || ""} ${s.url || ""} ${s.docsUrl || ""}`.toLowerCase();
  TOP_DOMAINS.forEach((dom, idx) => {
    if (hay.includes(dom)) score += (TOP_DOMAINS.length - idx) * 120;
  });
  if (s.logoUrl && !s.logoUrl.includes("modelcontextprotocol.io")) score += 40;
  if (s.description && s.description.length > 35) score += 20;
  if (s.authType === "oauth") score += 15;
  return score;
}

const ranked = [...all].sort((a, b) => {
  const diff = scoreServer(b) - scoreServer(a);
  if (diff !== 0) return diff;
  return String(a.name || "").localeCompare(String(b.name || ""));
});

// Compact array format for ultra-fast 0ms client-side loading & instant search
// [id, registryName, name, prefix, category, url, authType, authHeader, description, docsUrl, logoUrl, official]
const compact = ranked.map((s) => [
  s.id,
  s.registryName || "",
  s.name,
  s.prefix,
  s.category,
  s.url,
  s.authType || "oauth",
  s.authHeader || "",
  s.description || "",
  s.docsUrl || "",
  s.logoUrl || "",
  s.official ? 1 : 0,
]);

const bundleJs = `window.__MCP_CATALOG_BUNDLE__ = ${JSON.stringify({
  total: compact.length,
  categories,
  rows: compact,
})};\n`;

const outPath = path.resolve("public/catalog-data.js");
await writeFile(outPath, bundleJs);
console.log("Generated public/catalog-data.js:", {
  count: compact.length,
  sizeKB: Math.round(Buffer.byteLength(bundleJs) / 1024),
  top5: ranked.slice(0, 5).map((x) => x.name),
});
