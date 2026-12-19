// Automated GitHub Token Expiration Checker & Resend Email Notifier (D-30 / D-7 / D-0)
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CONFIG_PATH = path.join(ROOT, "assets/data/site-config.json");
const AUDIT_PATH = path.join(ROOT, "assets/data/audit-logs.json");

function readJson(p, fallback) {
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(p, obj) {
  fs.writeFileSync(p, JSON.stringify(obj, null, 2) + "\n", "utf8");
}

function daysUntilUtc(dateStr) {
  const m = String(dateStr || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const targetMs = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const now = new Date();
  const todayMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.round((targetMs - todayMs) / (1000 * 60 * 60 * 24));
}

function pickMilestone(days) {
  if (days === null) return null;
  if (days <= 0) return { key: "D0", label: days === 0 ? "만료 당일 (D-Day)" : `만료 경과 (+${Math.abs(days)}일)` };
  if (days <= 7) return { key: "D7", label: `만료 임박 (D-${days})` };
  if (days <= 30) return { key: "D30", label: `만료 예고 (D-${days})` };
  return null;
}

async function sendAlertEmail({ toEmail, fromEmail, apiKey, expiresAt, days, milestone }) {
  const subject = `[KISTS Admin] GITHUB_TOKEN ${milestone.label} — 갱신 안내 (${expiresAt})`;
  const text = [
    "과학기술전략연구원(KISTS) 15년 운영 플랫폼 자동 알림입니다.",
    "",
    `• 대상: Vercel 환경변수 GITHUB_TOKEN`,
    `• 예정 만료일: ${expiresAt} (남은 일수: ${days}일)`,
    `• 상태: ${milestone.label}`,
    "",
    "[만료 시 영향 범위]",
    "- 공개 웹사이트(kists-web.vercel.app)는 정상 작동합니다.",
    "- 관리자 콘솔(/admin.html)의 GitHub 영구 저장 및 비밀번호 변경 저장만 일시 중지됩니다.",
    "",
    "[3단계 갱신 체크리스트]",
    "1. GitHub Settings → Developer settings → Tokens (classic)에서 repo 권한 새 토큰 발급",
    "2. Vercel kists-web → Settings → Environment Variables → GITHUB_TOKEN 값 교체 후 Redeploy",
    "3. /admin.html → 보안 · 비밀번호 탭에서 새 토큰 만료일(YYYY-MM-DD) 업데이트",
    "",
    "갱신 후 기존 만료 토큰은 GitHub에서 Revoke(삭제)해 주세요."
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ from: fromEmail, to: [toEmail], subject, text }),
    signal: AbortSignal.timeout(10000)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend HTTP ${res.status}: ${errText.slice(0, 180)}`);
  }
}

async function main() {
  const config = readJson(CONFIG_PATH, {});
  config.securityAlerts = config.securityAlerts || {
    githubTokenExpiresAt: "2027-12-19",
    warnDays: [30, 7, 0],
    lastReminderSentFor: ""
  };

  const expiresAt = (process.env.GITHUB_TOKEN_EXPIRES_AT || config.securityAlerts.githubTokenExpiresAt || "").trim();
  const days = daysUntilUtc(expiresAt);
  const milestone = pickMilestone(days);

  if (!milestone) {
    console.log(JSON.stringify({ status: "ok", expiresAt, daysRemaining: days, alertTriggered: false }));
    return;
  }

  const dedupeKey = `${expiresAt}:${milestone.key}`;
  if (config.securityAlerts.lastReminderSentFor === dedupeKey) {
    console.log(JSON.stringify({ status: "already_sent", expiresAt, daysRemaining: days, dedupeKey }));
    return;
  }

  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  const toEmail = (process.env.ADMIN_EMAIL || process.env.CONTACT_TO_EMAIL || "").trim();
  const fromEmail = (process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev").trim();

  if (!apiKey || !toEmail) {
    console.log(JSON.stringify({
      status: "skipped_no_secrets",
      expiresAt,
      daysRemaining: days,
      milestone: milestone.key,
      note: "Set RESEND_API_KEY and CONTACT_TO_EMAIL in GitHub Actions Secrets to enable automated email push."
    }));
    return;
  }

  await sendAlertEmail({ toEmail, fromEmail, apiKey, expiresAt, days, milestone });

  config.securityAlerts.lastReminderSentFor = dedupeKey;
  config.updatedAt = new Date().toISOString();
  writeJson(CONFIG_PATH, config);

  const audit = readJson(AUDIT_PATH, { schemaVersion: "1.0", emailLogs: [], uxChangeLogs: [] });
  audit.emailLogs = [
    {
      id: `tok-${Date.now()}`,
      timestamp: new Date().toISOString(),
      lang: "KO",
      organization: "KISTS Automation",
      topic: `GITHUB_TOKEN ${milestone.label}`,
      status: "alert-sent"
    },
    ...(audit.emailLogs || [])
  ].slice(0, 200);
  writeJson(AUDIT_PATH, audit);

  console.log(JSON.stringify({ status: "sent", expiresAt, daysRemaining: days, dedupeKey }));
}

main().catch((err) => {
  console.error("[TOKEN_EXPIRY_CHECK_ERROR]", err.message);
  process.exit(1);
});
