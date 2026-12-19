// Vercel Serverless Function: KISTS Contact Form via Resend API
// Required env vars on Vercel: RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL

import { appendAuditLog } from "./_lib/github-store.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (str) =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const MAIL_I18N = {
  en: {
    subjectPrefix: "KISTS Inquiry",
    heading: "Korea Institute for Science and Technology Strategy (KISTS) Inquiry",
    subHeading: "과학기술전략연구원 (KISTS) 웹사이트 문의",
    defaultTopic: "Business Partnership & Other Proposals",
    name: "Full Name",
    nameSub: "성함",
    org: "Organization",
    orgSub: "소속",
    email: "Email",
    emailSub: "이메일",
    topic: "Inquiry Track",
    topicSub: "문의 분야",
    langLabel: "Language",
    langSub: "언어",
    consent: "Privacy Consent",
    consentYes: "Agreed",
    msgLabel: "Message",
    errRequired: "Please provide your name, organization, a valid email address, and message.",
    errConsent: "Please agree to the collection and use of personal information.",
    errLength: "Please keep your message within 4,000 characters.",
    errConfig: "Email delivery environment variables (RESEND_API_KEY, etc.) are not configured on Vercel.",
    errSend: "An error occurred while sending your email. Please try again shortly.",
    errServer: "An unexpected server error occurred."
  },
  ko: {
    subjectPrefix: "KISTS 문의",
    heading: "과학기술전략연구원 (KISTS) 웹사이트 문의",
    subHeading: "Korea Institute for Science and Technology Strategy (KISTS) Inquiry",
    defaultTopic: "업무제휴 및 기타 제안",
    name: "성함",
    nameSub: "Full Name",
    org: "소속",
    orgSub: "Organization",
    email: "이메일",
    emailSub: "Email",
    topic: "문의 분야",
    topicSub: "Inquiry Track",
    langLabel: "작성 언어",
    langSub: "Language",
    consent: "개인정보 동의",
    consentYes: "동의함",
    msgLabel: "문의 내용",
    errRequired: "성함, 소속 기관, 유효한 이메일, 문의 내용을 모두 입력해 주세요.",
    errConsent: "개인정보 수집·이용에 동의해 주세요.",
    errLength: "문의 내용은 4,000자 이내로 작성해 주세요.",
    errConfig: "메일 발송 환경변수(RESEND_API_KEY 등)가 아직 Vercel에 설정되지 않았습니다.",
    errSend: "메일 발송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
    errServer: "서버 처리 중 오류가 발생했습니다."
  },
  ja: {
    subjectPrefix: "KISTS お問い合わせ",
    heading: "KISTS ウェブサイトお問い合わせ",
    subHeading: "과학기술전략연구원 (KISTS) 웹사이트 문의",
    defaultTopic: "業務提携・その他のご提案",
    name: "お名前",
    nameSub: "성함",
    org: "所属機関",
    orgSub: "소속",
    email: "メール",
    emailSub: "이메일",
    topic: "相談分野",
    topicSub: "문의 분야",
    langLabel: "言語",
    langSub: "언어",
    consent: "個人情報同意",
    consentYes: "同意済",
    msgLabel: "お問い合わせ内容",
    errRequired: "お名前、所属機関、有効なメールアドレス、お問い合わせ内容をすべて入力してください。",
    errConsent: "個人情報の収集・利用に同意してください。",
    errLength: "お問い合わせ内容は4,000文字以内で入力してください。",
    errConfig: "メール送信用の環境変数がVercelに設定されていません。",
    errSend: "メール送信中にエラーが発生しました。しばらくしてから再度お試しください。",
    errServer: "サーバー処理中にエラーが発生しました。"
  },
  zh: {
    subjectPrefix: "KISTS 咨询",
    heading: "KISTS 官方网站咨询",
    subHeading: "과학기술전략연구원 (KISTS) 웹사이트 문의",
    defaultTopic: "业务合作及其他提案",
    name: "姓名",
    nameSub: "성함",
    org: "所属机构",
    orgSub: "소속",
    email: "电子邮箱",
    emailSub: "이메일",
    topic: "咨询领域",
    topicSub: "문의 분야",
    langLabel: "语言",
    langSub: "언어",
    consent: "隐私同意",
    consentYes: "已同意",
    msgLabel: "咨询内容",
    errRequired: "请完整填写姓名、所属机构、有效邮箱及咨询内容。",
    errConsent: "请同意个人信息的收集与使用。",
    errLength: "咨询内容请控制在4,000字以内。",
    errConfig: "Vercel 尚未配置邮件发送环境变量。",
    errSend: "邮件发送时出现错误，请稍后重试。",
    errServer: "服务器处理时发生错误。"
  },
  es: {
    subjectPrefix: "KISTS Consulta",
    heading: "Consulta del Sitio Web de KISTS",
    subHeading: "과학기술전략연구원 (KISTS) 웹사이트 문의",
    defaultTopic: "Alianzas Comerciales y Otras Propuestas",
    name: "Nombre",
    nameSub: "성함",
    org: "Organización",
    orgSub: "소속",
    email: "Correo",
    emailSub: "이메일",
    topic: "Área de Consulta",
    topicSub: "문의 분야",
    langLabel: "Idioma",
    langSub: "언어",
    consent: "Consentimiento",
    consentYes: "Aceptado",
    msgLabel: "Mensaje",
    errRequired: "Complete su nombre, organización, un correo válido y el mensaje.",
    errConsent: "Por favor, acepte la recopilación y el uso de datos personales.",
    errLength: "Por favor, mantenga su mensaje dentro de 4.000 caracteres.",
    errConfig: "Las variables de entorno de correo no están configuradas en Vercel.",
    errSend: "Ocurrió un error al enviar el correo. Inténtelo nuevamente.",
    errServer: "Ocurrió un error interno en el servidor."
  },
  fr: {
    subjectPrefix: "KISTS Demande",
    heading: "Demande via le site officiel du KISTS",
    subHeading: "과학기술전략연구원 (KISTS) 웹사이트 문의",
    defaultTopic: "Partenariats et autres propositions",
    name: "Nom complet",
    nameSub: "성함",
    org: "Organisation",
    orgSub: "소속",
    email: "E-mail",
    emailSub: "이메일",
    topic: "Domaine de demande",
    topicSub: "문의 분야",
    langLabel: "Langue",
    langSub: "언어",
    consent: "Consentement",
    consentYes: "Accepté",
    msgLabel: "Message",
    errRequired: "Veuillez renseigner votre nom, votre organisation, une adresse e-mail valide et votre message.",
    errConsent: "Veuillez accepter la collecte et l’utilisation de vos données personnelles.",
    errLength: "Veuillez limiter votre message à 4 000 caractères.",
    errConfig: "Les variables d’environnement d’envoi d’e-mails ne sont pas configurées sur Vercel.",
    errSend: "Une erreur est survenue lors de l’envoi de l’e-mail. Veuillez réessayer.",
    errServer: "Une erreur interne du serveur est survenue."
  }
};

const SUPPORTED_LANGS = Object.keys(MAIL_I18N);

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

  const rawLang = String(body.lang || "en").trim().toLowerCase().slice(0, 2);
  const lang = SUPPORTED_LANGS.includes(rawLang) ? rawLang : "en";
  const t = MAIL_I18N[lang];

  const name = String(body.name || "").trim();
  const organization = String(body.organization || "").trim();
  const email = String(body.email || "").trim();
  const topic = String(body.topic || t.defaultTopic).trim();
  const message = String(body.message || "").trim();
  const privacyConsent = body.privacyConsent === true;

  if (!name || !organization || !EMAIL_RE.test(email) || !message) {
    return res.status(400).json({ ok: false, error: t.errRequired });
  }
  if (!privacyConsent) {
    return res.status(400).json({ ok: false, error: t.errConsent });
  }
  if (message.length > 4000) {
    return res.status(400).json({ ok: false, error: t.errLength });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !fromEmail || !toEmail) {
    return res.status(503).json({ ok: false, error: t.errConfig });
  }

  const subject = `[${t.subjectPrefix}] ${topic} - ${organization} (${name})`;
  const textBody = [
    `[${t.heading}]`,
    t.subHeading,
    ``,
    `${t.name} (${t.nameSub}): ${name}`,
    `${t.org} (${t.orgSub}): ${organization}`,
    `${t.email} (${t.emailSub}): ${email}`,
    `${t.topic} (${t.topicSub}): ${topic}`,
    `${t.langLabel} (${t.langSub}): ${lang.toUpperCase()}`,
    `${t.consent}: ${t.consentYes}`,
    ``,
    `${t.msgLabel}:`,
    message
  ].join("\n");

  const labelCell = (primary, secondary) =>
    `<td style="padding: 8px 12px; background: #f5f7fa; border-bottom: 1px solid #e2e8f0; width: 170px; vertical-align: top;">
      <div style="font-weight: 700; color: #0f2942; font-size: 13px;">${escapeHtml(primary)}</div>
      <div style="font-weight: 400; color: #64748b; font-size: 11px; margin-top: 1px;">${escapeHtml(secondary)}</div>
    </td>`;

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1e293b; line-height: 1.55;">
      <h2 style="color: #0f2942; margin: 0 0 2px 0; font-size: 18px;">${escapeHtml(t.heading)}</h2>
      <p style="color: #64748b; margin: 0 0 16px 0; font-size: 12px;">${escapeHtml(t.subHeading)}</p>
      <table style="border-collapse: collapse; width: 100%; max-width: 620px; margin-bottom: 16px; border: 1px solid #e2e8f0;">
        <tr>${labelCell(t.name, t.nameSub)}<td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px;">${escapeHtml(name)}</td></tr>
        <tr>${labelCell(t.org, t.orgSub)}<td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px;">${escapeHtml(organization)}</td></tr>
        <tr>${labelCell(t.email, t.emailSub)}<td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px;"><a href="mailto:${escapeHtml(email)}" style="color: #1e5aa8;">${escapeHtml(email)}</a></td></tr>
        <tr>${labelCell(t.topic, t.topicSub)}<td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px;">${escapeHtml(topic)}</td></tr>
        <tr>${labelCell(t.langLabel, t.langSub)}<td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; font-size: 13px; color: #475569;">${escapeHtml(lang.toUpperCase())}</td></tr>
      </table>
      <div style="padding: 14px 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; white-space: pre-wrap; max-width: 588px; font-size: 14px;">${escapeHtml(message)}</div>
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
      return res.status(502).json({ ok: false, error: t.errSend });
    }

    const data = await resendRes.json();
    // Non-blocking audit log record when GITHUB_TOKEN is configured
    appendAuditLog("email", {
      id: data.id || `MAIL-${Date.now()}`,
      timestamp: new Date().toISOString(),
      direction: "inbound+outbound",
      lang,
      topic,
      organization,
      status: "delivered",
      provider: "Resend"
    }).catch(() => {});
    return res.status(200).json({ ok: true, id: data.id || null });
  } catch (err) {
    console.error("[CONTACT_HANDLER_ERROR]", err.message);
    return res.status(500).json({ ok: false, error: t.errServer });
  }
}
