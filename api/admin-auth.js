// Vercel Serverless Function: KISTS Admin Authentication, Password Setup & Email Reset
import crypto from "node:crypto";
import {
  getAdminSecret,
  getTokenSecret,
  hasEmailResetConfig,
  getResetRecipientEmail,
  maskEmail,
  hashPasswordScrypt,
  verifyPasswordScrypt,
  verifyEnvPassword,
  signToken,
  verifyToken,
  extractBearer,
  hasGitHubPersistence,
  readAuthStore,
  writeAuthStore,
  appendAuditLog
} from "./_lib/github-store.js";

const MIN_PASSWORD_LENGTH = 8;
const RESET_TTL_MS = 1000 * 60 * 15; // 15 minutes
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function parseBody(req) {
  let body = req.body;
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch {
      return null;
    }
  }
  return body || {};
}

function hashResetCode(code, salt) {
  return crypto.createHash("sha256").update(`${salt}:${code}`).digest("hex");
}

function issueSessionToken(ver = 0) {
  return signToken({
    role: "admin",
    ver,
    iat: Date.now(),
    exp: Date.now() + SESSION_TTL_MS
  });
}

async function sendResetEmail(toEmail, code) {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject: "[KISTS Admin] 관리자 비밀번호 설정/초기화 인증코드",
      text: [
        "과학기술전략연구원(KISTS) 관리자 콘솔의 비밀번호 설정/초기화 요청이 접수되었습니다.",
        "",
        `인증코드: ${code}`,
        "유효시간: 15분",
        "",
        "본인이 요청하지 않은 경우 이 메일을 무시해 주세요."
      ].join("\n")
    }),
    signal: AbortSignal.timeout(10000)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend failed (${res.status}): ${errText.slice(0, 180)}`);
  }
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    const session = verifyToken(extractBearer(req));
    const store = await readAuthStore();
    const hasCustom = Boolean(store?.password?.hash);
    const hasEnv = Boolean(getAdminSecret());
    const ver = Number(store?.version || 0);
    const authenticated = Boolean(session && session.role === "admin" && Number(session.ver || 0) === ver);

    return res.status(200).json({
      authenticated,
      configured: hasCustom || hasEnv,
      hasEnvPassword: hasEnv,
      usingCustomPassword: hasCustom,
      passwordUpdatedAt: store?.password?.updatedAt || null,
      githubPersistence: hasGitHubPersistence(),
      emailResetAvailable: hasEmailResetConfig() && hasGitHubPersistence(),
      resetEmailMasked: hasEmailResetConfig() ? maskEmail(getResetRecipientEmail()) : ""
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  const body = parseBody(req);
  if (!body) {
    return res.status(400).json({ ok: false, error: "Invalid JSON payload" });
  }

  const action = String(body.action || "login");

  // 1) Request 6-digit email reset / initial setup code
  if (action === "request-reset") {
    if (!hasGitHubPersistence()) {
      return res.status(503).json({
        ok: false,
        error: "GITHUB_TOKEN이 Vercel 환경변수에 설정되어 있지 않아 백엔드 비밀번호 저장을 사용할 수 없습니다."
      });
    }
    if (!hasEmailResetConfig() || !getTokenSecret()) {
      return res.status(503).json({
        ok: false,
        error: "이메일 인증 초기화에는 RESEND_API_KEY 및 CONTACT_TO_EMAIL 설정이 필요합니다."
      });
    }

    const toEmail = getResetRecipientEmail();
    const code = String(crypto.randomInt(100000, 999999));
    const salt = crypto.randomBytes(12).toString("hex");
    const codeHash = hashResetCode(code, salt);
    const challengeToken = signToken({
      purpose: "pwd-reset",
      salt,
      codeHash,
      exp: Date.now() + RESET_TTL_MS
    });

    try {
      await sendResetEmail(toEmail, code);
      return res.status(200).json({
        ok: true,
        challengeToken,
        emailMasked: maskEmail(toEmail),
        expiresInMinutes: 15
      });
    } catch (err) {
      return res.status(502).json({
        ok: false,
        error: `인증 이메일 발송 실패: ${err.message}`
      });
    }
  }

  // 2) Confirm email reset / initial password setup
  if (action === "confirm-reset") {
    if (!hasGitHubPersistence()) {
      return res.status(503).json({ ok: false, error: "GITHUB_TOKEN이 설정되어 있지 않습니다." });
    }
    const challenge = verifyToken(String(body.challengeToken || ""));
    if (!challenge || challenge.purpose !== "pwd-reset") {
      return res.status(401).json({ ok: false, error: "인증코드가 만료되었거나 유효하지 않습니다. 다시 요청해 주세요." });
    }

    const code = String(body.code || "").trim();
    const expected = Buffer.from(String(challenge.codeHash || ""), "hex");
    const actual = Buffer.from(hashResetCode(code, challenge.salt), "hex");
    if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
      return res.status(401).json({ ok: false, error: "인증코드 6자리가 일치하지 않습니다." });
    }

    const newPassword = String(body.newPassword || "");
    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({ ok: false, error: `비밀번호는 최소 ${MIN_PASSWORD_LENGTH}자 이상이어야 합니다.` });
    }

    const current = (await readAuthStore()) || { version: 0 };
    const nextVersion = Number(current.version || 0) + 1;
    const nextStore = {
      schemaVersion: "1.0",
      version: nextVersion,
      password: hashPasswordScrypt(newPassword),
      updatedBy: "email-reset"
    };

    try {
      const writeResult = await writeAuthStore(nextStore, "chore(auth): update admin password hash via email verification");
      await appendAuditLog("ux", {
        id: `auth-${Date.now()}`,
        timestamp: new Date().toISOString(),
        mode: "email-reset",
        scope: "security",
        summary: "Admin password set/reset via verified email code"
      });
      return res.status(200).json({
        ok: true,
        token: issueSessionToken(nextVersion),
        persisted: writeResult.persisted,
        passwordUpdatedAt: nextStore.password.updatedAt
      });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message });
    }
  }

  // 3) Change password while authenticated
  if (action === "change-password") {
    const store = await readAuthStore();
    const currentVer = Number(store?.version || 0);
    const session = verifyToken(extractBearer(req));
    if (!session || session.role !== "admin" || Number(session.ver || 0) !== currentVer) {
      return res.status(401).json({ ok: false, error: "관리자 로그인이 필요합니다." });
    }
    if (!hasGitHubPersistence()) {
      return res.status(503).json({
        ok: false,
        error: "GITHUB_TOKEN이 설정되어 있지 않아 변경된 비밀번호를 영구 저장할 수 없습니다."
      });
    }

    const currentPassword = String(body.currentPassword || "");
    const newPassword = String(body.newPassword || "");
    const isValidCurrent = store?.password?.hash
      ? verifyPasswordScrypt(currentPassword, store.password)
      : verifyEnvPassword(currentPassword);

    if (!isValidCurrent) {
      return res.status(401).json({ ok: false, error: "현재 비밀번호가 일치하지 않습니다." });
    }
    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({ ok: false, error: `새 비밀번호는 최소 ${MIN_PASSWORD_LENGTH}자 이상이어야 합니다.` });
    }

    const nextVersion = currentVer + 1;
    const nextStore = {
      schemaVersion: "1.0",
      version: nextVersion,
      password: hashPasswordScrypt(newPassword),
      updatedBy: "admin-console"
    };

    try {
      const writeResult = await writeAuthStore(nextStore, "chore(auth): change admin password hash from console");
      await appendAuditLog("ux", {
        id: `auth-${Date.now()}`,
        timestamp: new Date().toISOString(),
        mode: "manual",
        scope: "security",
        summary: "Admin password changed in console"
      });
      return res.status(200).json({
        ok: true,
        token: issueSessionToken(nextVersion),
        persisted: writeResult.persisted,
        passwordUpdatedAt: nextStore.password.updatedAt
      });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message });
    }
  }

  // 4) Reset back to Vercel ADMIN_PASSWORD env var
  if (action === "reset-to-env") {
    const store = await readAuthStore();
    const currentVer = Number(store?.version || 0);
    const session = verifyToken(extractBearer(req));
    if (!session || session.role !== "admin" || Number(session.ver || 0) !== currentVer) {
      return res.status(401).json({ ok: false, error: "관리자 로그인이 필요합니다." });
    }
    if (!getAdminSecret()) {
      return res.status(400).json({ ok: false, error: "Vercel 환경변수 ADMIN_PASSWORD가 설정되어 있지 않아 초기화할 수 없습니다." });
    }
    if (!hasGitHubPersistence()) {
      return res.status(503).json({ ok: false, error: "GITHUB_TOKEN이 설정되어 있지 않습니다." });
    }

    const nextVersion = currentVer + 1;
    const nextStore = {
      schemaVersion: "1.0",
      version: nextVersion,
      password: null,
      updatedAt: new Date().toISOString(),
      updatedBy: "reset-to-env"
    };

    try {
      await writeAuthStore(nextStore, "chore(auth): reset admin password to Vercel env default");
      await appendAuditLog("ux", {
        id: `auth-${Date.now()}`,
        timestamp: new Date().toISOString(),
        mode: "manual",
        scope: "security",
        summary: "Admin password reverted to ADMIN_PASSWORD env var"
      });
      return res.status(200).json({
        ok: true,
        token: issueSessionToken(nextVersion),
        usingCustomPassword: false
      });
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message });
    }
  }

  // 5) Default: Login
  const store = await readAuthStore();
  const hasCustom = Boolean(store?.password?.hash);
  const hasEnv = Boolean(getAdminSecret());
  if (!hasCustom && !hasEnv) {
    return res.status(503).json({
      ok: false,
      error: "비밀번호가 아직 설정되지 않았습니다. 아래 '비밀번호 설정/초기화 (이메일 인증)' 또는 Vercel 환경변수 ADMIN_PASSWORD를 설정해 주세요."
    });
  }

  const input = String(body.password || "");
  const ok = hasCustom
    ? verifyPasswordScrypt(input, store.password)
    : verifyEnvPassword(input);

  if (!ok) {
    return res.status(401).json({ ok: false, error: "비밀번호가 올바르지 않습니다." });
  }

  const token = issueSessionToken(Number(store?.version || 0));
  return res.status(200).json({
    ok: true,
    token,
    usingCustomPassword: hasCustom,
    githubPersistence: hasGitHubPersistence()
  });
}
