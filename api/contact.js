// Vercel Serverless Function: KISTS Contact Form via Resend API
// Required env vars on Vercel: RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (str) =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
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
  body = body || {};

  // Honeypot spam trap
  if (body.website && String(body.website).trim() !== "") {
    return res.status(200).json({ ok: true });
  }

  const name = String(body.name || "").trim();
  const organization = String(body.organization || "").trim();
  const email = String(body.email || "").trim();
  const topic = String(body.topic || "일반 자문·협력").trim();
  const message = String(body.message || "").trim();
  const privacyConsent = body.privacyConsent === true;

  if (!name || !organization || !EMAIL_RE.test(email) || !message) {
    return res.status(400).json({
      ok: false,
      error: "성함, 소속 기관, 유효한 이메일, 문의 내용을 모두 입력해 주세요."
    });
  }
  if (!privacyConsent) {
    return res.status(400).json({
      ok: false,
      error: "개인정보 수집·이용에 동의해 주세요."
    });
  }
  if (message.length > 4000) {
    return res.status(400).json({
      ok: false,
      error: "문의 내용은 4,000자 이내로 작성해 주세요."
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !fromEmail || !toEmail) {
    return res.status(503).json({
      ok: false,
      error: "메일 발송 환경변수(RESEND_API_KEY 등)가 아직 Vercel에 설정되지 않았습니다."
    });
  }

  const subject = `[KISTS 문의] ${topic} - ${organization} (${name})`;
  const textBody = [
    `[과학기술전략연구원 (KISTS) 웹사이트 문의]`,
    `성함: ${name}`,
    `소속: ${organization}`,
    `이메일: ${email}`,
    `문의 분야: ${topic}`,
    `개인정보 동의: 동의함`,
    ``,
    `문의 내용:`,
    message
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; color: #1e293b; line-height: 1.6;">
      <h2 style="color: #0f2942; margin-bottom: 12px;">과학기술전략연구원 (KISTS) 웹사이트 문의</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px; margin-bottom: 16px;">
        <tr><td style="padding: 6px 10px; background: #f5f7fa; font-weight: 700; width: 120px;">성함</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 10px; background: #f5f7fa; font-weight: 700;">소속</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(organization)}</td></tr>
        <tr><td style="padding: 6px 10px; background: #f5f7fa; font-weight: 700;">이메일</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 6px 10px; background: #f5f7fa; font-weight: 700;">문의 분야</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(topic)}</td></tr>
      </table>
      <div style="padding: 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody
      }),
      signal: AbortSignal.timeout(10000)
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error("[RESEND_ERROR]", resendRes.status, errText);
      return res.status(502).json({
        ok: false,
        error: "메일 발송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요."
      });
    }

    const data = await resendRes.json();
    return res.status(200).json({ ok: true, id: data.id || null });
  } catch (err) {
    console.error("[CONTACT_HANDLER_ERROR]", err.message);
    return res.status(500).json({
      ok: false,
      error: "서버 처리 중 오류가 발생했습니다."
    });
  }
}
