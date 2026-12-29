// Vercel Serverless Function: KISTS Admin CMS, 15-Year Routine, Statistics & Audit Sync
import {
  verifyToken,
  extractBearer,
  hasGitHubPersistence,
  readRepoJson,
  writeRepoJson,
  appendAuditLog
} from "./_lib/github-store.js";

const ALLOWED_TARGETS = {
  "site-config": "assets/data/site-config.json",
  statistics: "assets/data/statistics.json",
  ecosystem: "assets/data/ecosystem.json",
  trends: "assets/data/trends.json",
  insights: "assets/data/insights.json",
  grants: "assets/data/grants.json"
};

export default async function handler(req, res) {
  const session = verifyToken(extractBearer(req));
  if (!session) {
    return res.status(401).json({ ok: false, error: "Unauthorized. Please sign in to the Admin Console." });
  }

  if (req.method === "GET") {
    const githubLive = hasGitHubPersistence();
    if (!githubLive) {
      return res.status(200).json({ ok: true, mode: "preview-only", githubPersistence: false });
    }
    try {
      const [siteConfig, statistics, ecosystem, trends, insights, grants, auditLogs] = await Promise.all([
        readRepoJson("assets/data/site-config.json"),
        readRepoJson("assets/data/statistics.json"),
        readRepoJson("assets/data/ecosystem.json"),
        readRepoJson("assets/data/trends.json"),
        readRepoJson("assets/data/insights.json"),
        readRepoJson("assets/data/grants.json"),
        readRepoJson("assets/data/audit-logs.json")
      ]);
      return res.status(200).json({
        ok: true,
        mode: "github-live",
        githubPersistence: true,
        data: {
          "site-config": siteConfig?.data || null,
          statistics: statistics?.data || null,
          ecosystem: ecosystem?.data || null,
          trends: trends?.data || null,
          insights: insights?.data || null,
          grants: grants?.data || null,
          "audit-logs": auditLogs?.data || null
        }
      });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message });
    }
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid JSON payload" });
    }
  }

  const target = String(body?.target || "");
  const payload = body?.payload;
  const summary = String(body?.summary || `Admin updated ${target}`).slice(0, 240);
  const mode = body?.mode === "auto" ? "auto" : "manual";

  const filePath = ALLOWED_TARGETS[target];
  if (!filePath || !payload || typeof payload !== "object") {
    return res.status(400).json({ ok: false, error: "Invalid target or JSON payload." });
  }

  if (!hasGitHubPersistence()) {
    return res.status(200).json({
      ok: true,
      persisted: false,
      mode: "preview-only",
      message: "GITHUB_TOKEN is not set on Vercel. Changes saved to local browser preview only."
    });
  }

  try {
    const nowIso = new Date().toISOString();
    payload.updatedAt = nowIso;
    if (target === "statistics") {
      payload.lastDetectedAt = nowIso;
    }

    const writeRes = await writeRepoJson(
      filePath,
      payload,
      `chore(admin): update ${target} (${nowIso.slice(0, 10)})`
    );

    await appendAuditLog("ux", {
      id: `UX-${Date.now()}`,
      timestamp: nowIso,
      actor: "Institute Admin",
      mode,
      scope: target,
      summary
    });

    return res.status(200).json({
      ok: true,
      persisted: true,
      mode: "github-live",
      commitSha: writeRes.commitSha,
      updatedAt: nowIso
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
