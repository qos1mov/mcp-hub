import { lookup } from "node:dns/promises";
import net from "node:net";

const ALLOWED_SCHEMES = new Set(["http:", "https:"]);

function isPrivateIPv4(ip) {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return true;
  const [a, b] = parts;
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8
  if (a === 127) return true; // 127.0.0.0/8 loopback
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local & cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
  if (a >= 224) return true; // multicast & reserved
  return false;
}

function isPrivateIPv6(ip) {
  const norm = ip.toLowerCase().replace(/^\[|\]$/g, "");
  if (norm === "::1" || norm === "::") return true;
  if (norm.startsWith("::ffff:")) {
    const v4 = norm.slice(7);
    if (net.isIPv4(v4)) return isPrivateIPv4(v4);
  }
  if (norm.startsWith("fc") || norm.startsWith("fd")) return true; // Unique local fc00::/7
  if (norm.startsWith("fe8") || norm.startsWith("fe9") || norm.startsWith("fea") || norm.startsWith("feb")) return true; // Link-local fe80::/10
  return false;
}

export function isPrivateIp(ip) {
  const kind = net.isIP(ip);
  if (kind === 4) return isPrivateIPv4(ip);
  if (kind === 6) return isPrivateIPv6(ip);
  return true;
}

export async function validateOutboundUrl(rawUrl, { allowPrivate = process.env.HUB_ALLOW_PRIVATE_URLS === "true" } = {}) {
  let parsed;
  try {
    parsed = new URL(String(rawUrl || "").trim());
  } catch {
    throw new Error("Invalid URL format");
  }
  if (!ALLOWED_SCHEMES.has(parsed.protocol)) {
    throw new Error("Only http:// and https:// URLs are supported");
  }
  if (parsed.username || parsed.password) {
    throw new Error("Embedded URL credentials are not allowed");
  }

  if (allowPrivate) return parsed;

  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("Private or local network hosts are blocked for security");
  }

  if (net.isIP(host)) {
    if (isPrivateIp(host)) {
      throw new Error("Private or internal IP addresses are blocked for security");
    }
    return parsed;
  }

  try {
    const records = await lookup(host, { all: true, verbatim: true });
    if (!records || records.length === 0) {
      throw new Error(`Unable to resolve host: ${host}`);
    }
    for (const rec of records) {
      if (isPrivateIp(rec.address)) {
        throw new Error("Domain resolves to a private or internal IP address");
      }
    }
  } catch (err) {
    if (err.message.includes("private") || err.message.includes("Unable to resolve")) throw err;
    throw new Error(`DNS lookup failed for ${host}: ${err.message}`);
  }

  return parsed;
}

// Sliding window in-memory rate limiter (per IP / key)
const buckets = new Map();
let lastSweep = Date.now();

export function checkRateLimit(key, { limit = 60, windowMs = 60_000 } = {}) {
  const now = Date.now();
  if (now - lastSweep > 60_000 && buckets.size > 500) {
    lastSweep = now;
    for (const [k, entry] of buckets.entries()) {
      if (entry.resetAt <= now) buckets.delete(k);
    }
  }
  let entry = buckets.get(key);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + windowMs };
    buckets.set(key, entry);
  }
  entry.count += 1;
  const remaining = Math.max(0, limit - entry.count);
  const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
  return {
    allowed: entry.count <= limit,
    limit,
    remaining,
    retryAfterSec,
  };
}
