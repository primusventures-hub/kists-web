const SUPPORTED_LANGS = ["en", "ko", "ja", "zh", "es"];
const DEFAULT_LANG = "en";
const STORAGE_KEY = "kists_lang";

let translationsCache = null;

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

export async function initI18n() {
  const dictMap = await loadTranslations();
  const selectEl = document.getElementById("lang-select");
  const buttons = document.querySelectorAll("[data-lang-btn]");

  const applyLang = (lang) => {
    const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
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
  };

  selectEl?.addEventListener("change", (e) => applyLang(e.target.value));
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.langBtn));
  });

  applyLang(resolveInitialLang());
}
