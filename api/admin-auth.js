// Vercel Serverless Function: KISTS Admin Authentication
import crypto from "node:crypto";
import { getAdminSecret, signToken, verifyToken, extractBearer, hasGitHubPersistence } from "./_lib/github-store.js";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const session = verifyToken(extractBearer(req));
    return res.status(200).json({
      authenticated: Boolean(session),
      configured: Boolean(getAdminSecret()),
      githubPersistence: hasGitHubPersistence()
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  const secret = getAdminSecret();
  if (!secret) {
    return res.status(503).json({
      ok: false,
      error: "ADMIN_PASSWORD is not configured in Vercel Environment Variables."
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid JSON payload" });
    }
  }

  const input = String(body?.password || "");
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(secret).digest();
  if (!crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ ok: false, error: "Invalid administrator password." });
  }

  const token = signToken({
    role: "admin",
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 12 // 12 hours
  });

  return res.status(200).json({
    ok: true,
    token,
    githubPersistence: hasGitHubPersistence()
  });
}
