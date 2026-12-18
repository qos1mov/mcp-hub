import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

const ENC_PREFIX = "enc:v1:";

function getEncryptionKey() {
  const secret =
    process.env.HUB_ENCRYPTION_KEY ||
    process.env.HUB_OAUTH_SECRET ||
    process.env.HUB_MASTER_KEY ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    "mcp-hub-default-encryption-key-v1";
  return createHash("sha256").update(String(secret)).digest();
}

export function encryptSecret(plaintext) {
  if (!plaintext) return "";
  const str = String(plaintext);
  if (str.startsWith(ENC_PREFIX)) return str;
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(str, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${ENC_PREFIX}${iv.toString("base64url")}.${tag.toString("base64url")}.${encrypted.toString("base64url")}`;
}

export function decryptSecret(ciphertext) {
  if (!ciphertext) return "";
  const str = String(ciphertext);
  if (!str.startsWith(ENC_PREFIX)) return str;
  try {
    const rest = str.slice(ENC_PREFIX.length);
    const parts = rest.split(".");
    if (parts.length !== 3) return "";
    const iv = Buffer.from(parts[0], "base64url");
    const tag = Buffer.from(parts[1], "base64url");
    const data = Buffer.from(parts[2], "base64url");
    const decipher = createDecipheriv("aes-256-gcm", getEncryptionKey(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
  } catch {
    return "";
  }
}

export function isEncryptedSecret(val) {
  return typeof val === "string" && val.startsWith(ENC_PREFIX);
}
