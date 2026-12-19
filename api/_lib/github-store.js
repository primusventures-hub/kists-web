// Shared Admin Auth (HMAC-SHA256 / scrypt) & GitHub Contents API Persistence Store
import crypto from "node:crypto";

const DEFAULT_REPO = "primusventures-hub/kists-web";
const DEFAULT_BRANCH = "main";
export const AUTH_STORE_PATH = "private/admin-auth.json";

export function getAdminSecret() {
  return process.env.ADMIN_PASSWORD || "";
}

export function getTokenSecret() {
  return (
    process.env.ADMIN_TOKEN_SECRET ||
    process.env.ADMIN_PASSWORD ||
    process.env.RESEND_API_KEY ||
    ""
  );
}

export function hasEmailResetConfig() {
  return Boolean(process.env.RESEND_API_KEY && (process.env.CONTACT_TO_EMAIL || process.env.ADMIN_EMAIL));
}

export function getResetRecipientEmail() {
  return (process.env.ADMIN_EMAIL || process.env.CONTACT_TO_EMAIL || "").trim();
}

export function maskEmail(email) {
  if (!email || !email.includes("@")) return "";
  const [local, domain] = email.split("@");
  const visible = local.length <= 2 ? local.slice(0, 1) : local.slice(0, 2);
  return `${visible}${"*".repeat(Math.max(local.length - visible.length, 3))}@${domain}`;
}

export function hashPasswordScrypt(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return {
    algo: "scrypt",
    salt,
    hash,
    updatedAt: new Date().toISOString()
  };
}

export function verifyPasswordScrypt(password, record) {
  if (!record || record.algo !== "scrypt" || !record.salt || !record.hash) return false;
  try {
    const derived = crypto.scryptSync(String(password), record.salt, 64);
    const expected = Buffer.from(record.hash, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function verifyEnvPassword(password) {
  const secret = getAdminSecret();
  if (!secret) return false;
  const a = crypto.createHash("sha256").update(String(password)).digest();
  const b = crypto.createHash("sha256").update(secret).digest();
  return crypto.timingSafeEqual(a, b);
}

export function signToken(payloadObj) {
  const secret = getTokenSecret();
  if (!secret) return null;
  const payload = Buffer.from(JSON.stringify(payloadObj)).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyToken(token) {
  const secret = getTokenSecret();
  if (!secret || !token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data.exp || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

export function extractBearer(req) {
  const auth = req.headers?.authorization || "";
  if (auth.startsWith("Bearer ")) return auth.slice(7).trim();
  return "";
}

export function hasGitHubPersistence() {
  return Boolean(process.env.GITHUB_TOKEN);
}

export async function readRepoJson(filePath) {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO || DEFAULT_REPO;
  const branch = process.env.GITHUB_BRANCH || DEFAULT_BRANCH;
  if (!token) return null;

  const url = `https://api.github.com/repos/${repo}/contents/${filePath}?ref=${branch}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "kists-admin-backend"
    },
    signal: AbortSignal.timeout(8000)
  });
  if (!res.ok) return null;
  const meta = await res.json();
  const decoded = Buffer.from(meta.content || "", "base64").toString("utf8");
  return { sha: meta.sha, data: JSON.parse(decoded) };
}

export async function writeRepoJson(filePath, dataObj, commitMessage) {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO || DEFAULT_REPO;
  const branch = process.env.GITHUB_BRANCH || DEFAULT_BRANCH;
  if (!token) return { persisted: false, reason: "GITHUB_TOKEN not set" };

  const existing = await readRepoJson(filePath);
  const contentB64 = Buffer.from(JSON.stringify(dataObj, null, 2) + "\n", "utf8").toString("base64");
  const url = `https://api.github.com/repos/${repo}/contents/${filePath}`;

  const res = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "User-Agent": "kists-admin-backend"
    },
    body: JSON.stringify({
      message: commitMessage,
      content: contentB64,
      branch,
      ...(existing?.sha ? { sha: existing.sha } : {})
    }),
    signal: AbortSignal.timeout(10000)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GitHub write failed (${res.status}): ${errText.slice(0, 200)}`);
  }
  const out = await res.json();
  return { persisted: true, commitSha: out.commit?.sha || null };
}

export async function readAuthStore() {
  if (!hasGitHubPersistence()) return null;
  try {
    const record = await readRepoJson(AUTH_STORE_PATH);
    return record?.data || null;
  } catch {
    return null;
  }
}

export async function writeAuthStore(authObj, commitMessage) {
  return await writeRepoJson(AUTH_STORE_PATH, authObj, commitMessage);
}

export async function appendAuditLog(kind, entry) {
  if (!hasGitHubPersistence()) return { persisted: false };
  try {
    const current = (await readRepoJson("assets/data/audit-logs.json"))?.data || {
      schemaVersion: "1.0",
      emailLogs: [],
      uxChangeLogs: []
    };
    const listKey = kind === "email" ? "emailLogs" : "uxChangeLogs";
    current[listKey] = [entry, ...(current[listKey] || [])].slice(0, 200);
    return await writeRepoJson(
      "assets/data/audit-logs.json",
      current,
      `chore(audit): log ${kind} event (${entry.id || "auto"})`
    );
  } catch (err) {
    console.error("[AUDIT_LOG_ERROR]", err.message);
    return { persisted: false, error: err.message };
  }
}
