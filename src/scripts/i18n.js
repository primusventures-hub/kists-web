const SUPPORTED_LANGS = ["en", "ko", "ja", "zh"];
const DEFAULT_LANG = "en";
const STORAGE_KEY = "kists_lang";

let translationsCache = null;
let currentLang = DEFAULT_LANG;

const FALLBACK_MESSAGES = {
  en: {
    "form.required": "Please complete all required fields (*).",
    "form.consent": "Please agree to the collection and use of personal information.",
    "form.sending": "Submitting your inquiry...",
    "form.success": "Your inquiry has been received. We will review and respond shortly.",
    "form.offline": "The online inquiry endpoint is currently unavailable. Please email research@kists.kr directly.",
    "form.error": "Submission failed. Please try again shortly.",
    "form.network": "Please check your network connection or server status.",
    "pdf.missing.title": "Institute Profile PDF Unavailable",
    "pdf.missing.body": "{fileName} is not yet available at this deployment path. Please request the latest copy via the contact email or advisory inquiry form below.",
    "grants.fit": "Fit",
    "grants.deadline": "Deadline",
    "grants.cta": "Request Program Advisory →",
    "grants.empty": "No programs match your selected filters."
  },
  ko: {
    "form.required": "필수 항목(*)을 모두 입력해 주세요.",
    "form.consent": "개인정보 수집·이용에 동의해 주세요.",
    "form.sending": "전송 중입니다...",
    "form.success": "문의가 정상 접수되었습니다. 검토 후 회신드리겠습니다.",
    "form.offline": "현재 온라인 문의 접수 서버를 이용할 수 없습니다. research@kists.kr로 직접 메일 보내주시기 바랍니다.",
    "form.error": "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    "form.network": "네트워크 또는 배포 서버 연결을 확인해 주세요.",
    "pdf.missing.title": "기관소개서 PDF 준비 중",
    "pdf.missing.body": "{fileName} 파일이 아직 배포 경로에 배치되지 않았습니다. 최신 기관소개서 사본은 하단 Contact 이메일 또는 문의 폼으로 요청해 주세요.",
    "grants.fit": "적합도",
    "grants.deadline": "마감",
    "grants.cta": "공고·자문 검토 요청 →",
    "grants.empty": "선택한 조건에 맞는 과제가 없습니다."
  },
  ja: {
    "form.required": "必須項目(*)をすべてご入力ください。",
    "form.consent": "個人情報の収集・利用に同意してください。",
    "form.sending": "送信中です...",
    "form.success": "お問い合わせを正常に受け付けました。内容を確認のうえご連絡いたします。",
    "form.offline": "現在、オンラインお問い合わせ窓口を一時停止しております。research@kists.kr まで直接ご連絡ください。",
    "form.error": "送信に失敗しました。しばらくしてからもう一度お試しください。",
    "form.network": "ネットワークまたはサーバー接続をご確認ください。",
    "pdf.missing.title": "機関紹介PDF 準備中",
    "pdf.missing.body": "{fileName} はまだ公開パスに配置されていません。最新版はお問い合わせメールまたは相談フォームよりご請求ください。",
    "grants.fit": "適合度",
    "grants.deadline": "締切",
    "grants.cta": "公募・助言の相談 →",
    "grants.empty": "選択した条件に一致する公募はありません。"
  },
  zh: {
    "form.required": "请填写所有必填项(*)。",
    "form.consent": "请同意个人信息的收集与使用。",
    "form.sending": "正在提交...",
    "form.success": "您的咨询已成功提交，我们将审阅后尽快回复。",
    "form.offline": "在线咨询接口当前暂不可用，请直接发送邮件至 research@kists.kr。",
    "form.error": "提交失败，请稍后重试。",
    "form.network": "请检查网络连接或服务器状态。",
    "pdf.missing.title": "机构简介 PDF 准备中",
    "pdf.missing.body": "{fileName} 尚未部署至当前路径。如需最新版本，请通过页面底部联系邮箱或咨询表单索取。",
    "grants.fit": "匹配度",
    "grants.deadline": "截止日期",
    "grants.cta": "申请项目咨询 →",
    "grants.empty": "没有符合当前筛选条件的项目。"
  },
  es: {
    "form.required": "Por favor, complete todos los campos obligatorios (*).",
    "form.consent": "Por favor, acepte la recopilación y el uso de datos personales.",
    "form.sending": "Enviando su consulta...",
    "form.success": "Su consulta se ha recibido correctamente. La revisaremos y responderemos a la brevedad.",
    "form.offline": "El servicio de consultas en línea no está disponible en este momento. Escriba directamente a research@kists.kr.",
    "form.error": "No se pudo enviar la consulta. Inténtelo de nuevo en unos momentos.",
    "form.network": "Por favor, verifique su conexión de red o el estado del servidor.",
    "pdf.missing.title": "PDF institucional no disponible",
    "pdf.missing.body": "{fileName} aún no está disponible en esta ruta. Solicite la última versión mediante el correo de contacto o el formulario de consulta.",
    "grants.fit": "Afinidad",
    "grants.deadline": "Fecha límite",
    "grants.cta": "Solicitar asesoría →",
    "grants.empty": "No hay programas que coincidan con los filtros seleccionados."
  },
  fr: {
    "form.required": "Veuillez remplir tous les champs obligatoires (*).",
    "form.consent": "Veuillez accepter la collecte et l’utilisation de vos données personnelles.",
    "form.sending": "Envoi de votre demande en cours...",
    "form.success": "Votre demande a bien été reçue. Nous l’examinerons et vous répondrons rapidement.",
    "form.offline": "Le service de contact en ligne est temporairement indisponible. Veuillez écrire directement à research@kists.kr.",
    "form.error": "Échec de l’envoi. Veuillez réessayer dans un instant.",
    "form.network": "Veuillez vérifier votre connexion réseau ou l’état du serveur.",
    "pdf.missing.title": "PDF institutionnel indisponible",
    "pdf.missing.body": "{fileName} n’est pas encore disponible à cet emplacement. Veuillez demander la dernière version via l’adresse e-mail de contact ou le formulaire ci-dessous.",
    "grants.fit": "Adéquation",
    "grants.deadline": "Échéance",
    "grants.cta": "Demander un conseil →",
    "grants.empty": "Aucun programme ne correspond aux filtres sélectionnés."
  }
};

async function loadTranslations() {
  if (translationsCache) return translationsCache;
  try {
    const res = await fetch("../assets/i18n/translations.json", { cache: "no-store" });
    if (res.ok) {
      translationsCache = await res.json();
      return translationsCache;
    }
  } catch (_) {}
  return {};
}

function resolveInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = (params.get("lang") || "").toLowerCase();
  if (SUPPORTED_LANGS.includes(queryLang)) return queryLang;
  try {
    const saved = (localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
    if (SUPPORTED_LANGS.includes(saved)) return saved;
  } catch (_) {}
  return DEFAULT_LANG;
}

export function getCurrentLang() {
  return currentLang;
}
export const getLang = getCurrentLang;

export function t(key, vars = {}) {
  const dict = translationsCache?.[currentLang] || {};
  const fb = FALLBACK_MESSAGES[currentLang] || FALLBACK_MESSAGES.en;
  const enFb = FALLBACK_MESSAGES.en;
  let text = dict[key] ?? fb[key] ?? enFb[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replaceAll(`{${k}}`, String(v ?? ""));
  }
  return text;
}

// Expose synchronously for classic scripts such as main.js
window.kistsI18n = { getLang: getCurrentLang, t };

export async function initI18n() {
  const dictMap = await loadTranslations();
  const selectEl = document.getElementById("lang-select");
  const buttons = document.querySelectorAll("[data-lang-btn]");

  const applyLang = (lang) => {
    const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    currentLang = safeLang;
    const dict = dictMap[safeLang] || dictMap[DEFAULT_LANG] || {};

    document.documentElement.lang = safeLang;
    if (dict["meta.title"]) document.title = dict["meta.title"];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (!key || dict[key] === undefined) return;
      if (el.dataset.i18nHtml === "true") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (!key || dict[key] === undefined) return;
      el.setAttribute("placeholder", dict[key]);
    });

    const brandEl = document.querySelector(".brand");
    if (brandEl && dict["brand.full"]) {
      brandEl.setAttribute("aria-label", `KISTS — ${dict["brand.full"]}`);
    }

    if (selectEl) {
      selectEl.value = safeLang;
    }

    buttons.forEach((btn) => {
      const active = btn.dataset.langBtn === safeLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (_) {}

    window.dispatchEvent(new CustomEvent("kists:langchange", { detail: { lang: safeLang } }));
  };

  selectEl?.addEventListener("change", (e) => applyLang(e.target.value));
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.langBtn));
  });

  applyLang(resolveInitialLang());
}

function hydrateProtectedTokens() {
  const seq = [50,48,52,57,50,45,53,48,45,57,49,50];
  const val = seq.slice().reverse().map((c) => String.fromCharCode(c)).join("");
  document.querySelectorAll(".js-brn").forEach((el) => {
    if (el.textContent !== val) el.textContent = val;
  });
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", hydrateProtectedTokens, { once: true });
} else {
  hydrateProtectedTokens();
}
window.addEventListener("kists:langchange", hydrateProtectedTokens);
