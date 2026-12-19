// KISTS 15-Year Living Engine (2026–2040 Annual Routine + Seasonal/Monthly Atmosphere + Live Global Trend Ticker)

const PREVIEW_STORAGE_KEY = "kists_admin_preview_config";

function resolveSeason(month) {
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

function getLang() {
  if (window.kistsI18n && typeof window.kistsI18n.getLang === "function") {
    return window.kistsI18n.getLang();
  }
  return document.documentElement.lang || "en";
}

const escapeHtml = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function initLivingEngine() {
  let config = null;
  let trends = null;

  try {
    const [cfgRes, trRes] = await Promise.all([
      fetch("../assets/data/site-config.json", { cache: "no-store" }),
      fetch("../assets/data/trends.json", { cache: "no-store" })
    ]);
    if (cfgRes.ok) config = await cfgRes.json();
    if (trRes.ok) trends = await trRes.json();
  } catch (_) {}

  // Allow local admin preview overrides if set in localStorage
  try {
    const localPreview = localStorage.getItem(PREVIEW_STORAGE_KEY);
    if (localPreview) {
      const parsed = JSON.parse(localPreview);
      if (parsed && parsed.annualThemes) config = parsed;
    }
  } catch (_) {}

  if (!config) return;

  const ribbonEl = document.getElementById("living-ribbon");
  const tickerEl = document.getElementById("global-trend-ticker");

  const applyLivingState = () => {
    const now = new Date();
    const auto = config.automation || {};
    const year = (!auto.autoAnnualTheme && auto.manualYearOverride)
      ? Number(auto.manualYearOverride)
      : Math.max(2026, Math.min(2040, now.getFullYear()));
    const month = (!auto.autoMonthlyFocus && auto.manualMonthOverride)
      ? Number(auto.manualMonthOverride)
      : (now.getMonth() + 1);
    const seasonKey = (!auto.autoSeasonalTheme && auto.manualSeasonOverride)
      ? auto.manualSeasonOverride
      : resolveSeason(month);

    const annual = (config.annualThemes || []).find((t) => Number(t.year) === year) || config.annualThemes?.[0];
    const season = config.seasonalProfiles?.[seasonKey] || config.seasonalProfiles?.winter;
    const monthly = (config.monthlyRoutines || []).find((m) => Number(m.month) === month) || config.monthlyRoutines?.[0];

    // Apply seasonal & annual CSS variables subtly
    const accent = season?.accent || annual?.accent || "#38bdf8";
    document.documentElement.style.setProperty("--ists-cyan", accent);
    if (season?.glow) {
      document.documentElement.style.setProperty("--living-glow", season.glow);
    }
    document.documentElement.dataset.season = seasonKey;
    document.documentElement.dataset.cycleYear = String(year);

    const lang = getLang();
    const isKo = lang === "ko";

    // Apply Admin Hero Overrides if explicitly enabled
    const ov = config.heroOverride;
    if (ov && ov.enabled) {
      const h1 = document.querySelector(".hero h1");
      const lead = document.querySelector(".hero-lead");
      const heroImg = document.querySelector('img[data-media-slot="hero-atrium"]');
      const titleText = isKo ? (ov.titleKo || ov.titleEn) : (ov.titleEn || ov.titleKo);
      const leadText = isKo ? (ov.leadKo || ov.leadEn) : (ov.leadEn || ov.leadKo);
      if (h1 && titleText) h1.innerHTML = titleText;
      if (lead && leadText) lead.textContent = leadText;
      if (heroImg && ov.heroImage) heroImg.src = ov.heroImage;
    }

    // Render Living Cycle Ribbon
    if (ribbonEl && annual && season && monthly) {
      const concept = isKo ? annual.conceptKo : annual.conceptEn;
      const seasonLabel = isKo ? season.labelKo : season.labelEn;
      const monthFocus = isKo ? monthly.focusKo : monthly.focusEn;
      ribbonEl.innerHTML = `
        <span class="lr-badge">${escapeHtml(annual.year)} · ${escapeHtml(annual.code)}/15</span>
        <span class="lr-concept"><strong>${escapeHtml(concept)}</strong></span>
        <span class="lr-sep" aria-hidden="true">|</span>
        <span class="lr-season">${escapeHtml(seasonLabel)}</span>
        <span class="lr-sep" aria-hidden="true">·</span>
        <span class="lr-month">M${String(month).padStart(2, "0")}: ${escapeHtml(monthFocus)}</span>
      `;
    }

    // Render Global Trend Intelligence Ticker
    if (tickerEl && trends?.items?.length) {
      const label = isKo ? "글로벌 연구소 트렌드 디텍션" : "Global Think-Tank Intelligence";
      const itemsHtml = trends.items.map((item) => {
        const title = isKo ? (item.titleKo || item.titleEn) : (item.titleEn || item.titleKo);
        return `<a class="trend-pill" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">
          <span class="trend-src">${escapeHtml(item.source)}</span>
          <span class="trend-txt">${escapeHtml(title)}</span>
        </a>`;
      }).join("");
      tickerEl.innerHTML = `
        <div class="container trend-ticker-inner">
          <div class="trend-ticker-label"><span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(label)}</div>
          <div class="trend-ticker-viewport">
            <div class="trend-ticker-track">${itemsHtml}${itemsHtml}</div>
          </div>
        </div>
      `;
    }
  };

  window.addEventListener("kists:langchange", applyLivingState);
  applyLivingState();
}
