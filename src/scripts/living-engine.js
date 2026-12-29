// KISTS 15-Year Living Engine (2026–2040 Annual Routine + Seasonal/Monthly Atmosphere + Dynamic Empirical KPIs + Live Global Trend Ticker)

const PREVIEW_STORAGE_KEY = "kists_admin_preview_config";

function getKstDateParts(dateInput = new Date()) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const safeDate = Number.isNaN(d.getTime()) ? new Date() : d;
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(safeDate);
    const year = Number(parts.find((p) => p.type === "year")?.value || "2026");
    const month = Number(parts.find((p) => p.type === "month")?.value || "1");
    const day = Number(parts.find((p) => p.type === "day")?.value || "1");
    return { year, month, day };
  } catch (_) {
    const kst = new Date(safeDate.getTime() + 9 * 3600 * 1000);
    const [year, month, day] = kst.toISOString().slice(0, 10).split("-").map(Number);
    return { year, month, day };
  }
}

function pickLoc(obj, baseKey, lang) {
  if (!obj) return "";
  const cap = lang === "ko" ? "Ko" : lang === "ja" ? "Ja" : lang === "zh" ? "Zh" : "En";
  return obj[baseKey + cap] || obj[baseKey + "En"] || obj[baseKey + "Ko"] || "";
}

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

const KPI_I18N = {
  en: {
    rdUnit: "T KRW",
    rdLabel: "{year} Korea National R&D (+{yoy}% YoY)",
    rdSrc: "MSIT {year} ↗",
    robUnit: "",
    robLabel: "KR Robot Density (#1 · {ratio}× global avg)",
    robSrc: "IFR World Robotics ↗",
    netUnit: "+",
    netLabel: "Joint R&D & Advisory Tracks ({sectors} sectors)",
    netSrc: "KISTS Digital-Twin Matrix ↓",
    lonUnit: " mo",
    lonLabel: "15-Yr Longitudinal Tracking (M{n} live)",
    lonSrc: "Monthly Auto-Detection DB ↓"
  },
  ko: {
    rdUnit: "조 원",
    rdLabel: "{year} 국가 R&D 추적 예산 (+{yoy}% YoY)",
    rdSrc: "과기정통부(MSIT) {year} ↗",
    robUnit: "대",
    robLabel: "제조 로봇 밀도 세계 1위 (평균 {ratio}배)",
    robSrc: "IFR World Robotics ↗",
    netUnit: "",
    netLabel: "공동 R&D·자문 트랙 ({sectors}대 산업군)",
    netSrc: "32개 디지털트윈 DB ↓",
    lonUnit: "개월",
    lonLabel: "15년 종단 통계 추적 (M{n} 누적)",
    lonSrc: "월간 자동 디텍션 DB ↓"
  },
  ja: {
    rdUnit: "兆₩",
    rdLabel: "{year} 韓国国家R&D予算 (+{yoy}% YoY)",
    rdSrc: "MSIT {year} ↗",
    robUnit: "台",
    robLabel: "製造業ロボット密度 世界1位 (平均{ratio}倍)",
    robSrc: "IFR World Robotics ↗",
    netUnit: "+",
    netLabel: "共同R&D・助言トラック ({sectors}分野)",
    netSrc: "デジタルツインDB ↓",
    lonUnit: "か月",
    lonLabel: "15年縦断統計追跡 (M{n}蓄積)",
    lonSrc: "月次自動検知DB ↓"
  },
  zh: {
    rdUnit: "万亿韩元",
    rdLabel: "{year} 韩国国家研发预算 (+{yoy}% YoY)",
    rdSrc: "MSIT {year} ↗",
    robUnit: "台",
    robLabel: "制造业机器人密度 全球第1 (均值{ratio}倍)",
    robSrc: "IFR World Robotics ↗",
    netUnit: "+",
    netLabel: "联合研发与咨询轨道 ({sectors}大产业)",
    netSrc: "数字孪生矩阵 ↓",
    lonUnit: "个月",
    lonLabel: "15年纵向统计追踪 (已累计M{n})",
    lonSrc: "月度自动监测库 ↓"
  },
  es: {
    rdUnit: "B KRW",
    rdLabel: "I+D Nacional de Corea {year} (+{yoy}% YoY)",
    rdSrc: "MSIT {year} ↗",
    robUnit: "",
    robLabel: "Densidad robótica KR (#1 · {ratio}× prom.)",
    robSrc: "IFR World Robotics ↗",
    netUnit: "+",
    netLabel: "Líneas de I+D conjunta ({sectors} sectores)",
    netSrc: "Matriz Gemelo Digital ↓",
    lonUnit: " m",
    lonLabel: "Seguimiento longitudinal 15 años (M{n})",
    lonSrc: "BD Auto-detección ↓"
  },
  fr: {
    rdUnit: "T KRW",
    rdLabel: "R&D nationale Corée {year} (+{yoy}% YoY)",
    rdSrc: "MSIT {year} ↗",
    robUnit: "",
    robLabel: "Densité robotique KR (#1 · {ratio}× moy.)",
    robSrc: "IFR World Robotics ↗",
    netUnit: "+",
    netLabel: "Axes R&D conjoints ({sectors} secteurs)",
    netSrc: "Matrice Jumeau Numérique ↓",
    lonUnit: " mois",
    lonLabel: "Suivi longitudinal 15 ans (M{n} actif)",
    lonSrc: "Base auto-détection ↓"
  }
};

function fmt(template, vars) {
  let out = template;
  for (const [k, v] of Object.entries(vars)) {
    out = out.replaceAll("{" + k + "}", String(v));
  }
  return out;
}

export async function initLivingEngine() {
  let config = null;
  let trends = null;
  let stats = null;
  let ecosystem = null;

  try {
    const [cfgRes, trRes, stRes, ecRes] = await Promise.all([
      fetch("../assets/data/site-config.json", { cache: "no-store" }),
      fetch("../assets/data/trends.json", { cache: "no-store" }),
      fetch("../assets/data/statistics.json", { cache: "no-store" }),
      fetch("../assets/data/ecosystem.json", { cache: "no-store" })
    ]);
    if (cfgRes.ok) config = await cfgRes.json();
    if (trRes.ok) trends = await trRes.json();
    if (stRes.ok) stats = await stRes.json();
    if (ecRes.ok) ecosystem = await ecRes.json();
  } catch (_) {}

  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "1") {
      const localPreview = localStorage.getItem(PREVIEW_STORAGE_KEY);
      if (localPreview) {
        const parsed = JSON.parse(localPreview);
        if (parsed && parsed.annualThemes) config = parsed;
      }
    }
  } catch (_) {
    try { localStorage.removeItem(PREVIEW_STORAGE_KEY); } catch (__) {}
  }

  if (!config) return;

  const ribbonEl = document.getElementById("living-ribbon");
  const tickerEl = document.getElementById("global-trend-ticker");
  const kpiStripEl = document.getElementById("hero-kpi-strip");

  const applyLivingState = () => {
    const kst = getKstDateParts(new Date());
    const auto = config.automation || {};
    const year = (!auto.autoAnnualTheme && auto.manualYearOverride)
      ? Number(auto.manualYearOverride)
      : Math.max(2026, kst.year);
    const month = (!auto.autoMonthlyFocus && auto.manualMonthOverride)
      ? Number(auto.manualMonthOverride)
      : kst.month;
    const seasonKey = (!auto.autoSeasonalTheme && auto.manualSeasonOverride)
      ? auto.manualSeasonOverride
      : resolveSeason(month);

    const annualList = Array.isArray(config.annualThemes) ? config.annualThemes : [];
    const annual = annualList.find((t) => Number(t.year) === year)
      || (annualList.length > 0 ? annualList[(year - 2026) % annualList.length] : null);
    const season = config.seasonalProfiles?.[seasonKey] || config.seasonalProfiles?.winter;
    const monthly = (config.monthlyRoutines || []).find((m) => Number(m.month) === month) || config.monthlyRoutines?.[0];

    const accent = monthly?.accent || season?.accent || annual?.accent || "#38bdf8";
    const glow = monthly?.glow || season?.glow || "rgba(56, 189, 248, 0.18)";
    document.documentElement.style.setProperty("--ists-cyan", accent);
    document.documentElement.style.setProperty("--living-glow", glow);
    document.documentElement.dataset.season = seasonKey;
    document.documentElement.dataset.cycleYear = String(year);
    document.documentElement.dataset.cycleMonth = String(month).padStart(2, "0");

    const lang = getLang();
    const isKo = lang === "ko";
    const kt = KPI_I18N[lang] || KPI_I18N.en;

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

    // Dynamic Statistically Grounded Hero KPIs
    if (kpiStripEl && stats) {
      const rdSeries = stats.rdBudgetSeries || [];
      const latestRd = rdSeries[rdSeries.length - 1] || { year: "2026", value: 35.3 };
      const prevRd = rdSeries[rdSeries.length - 2] || { value: 29.6 };
      const rdYearMatch = String(latestRd.year || "2026").match(/\d{4}/);
      const rdYear = rdYearMatch ? rdYearMatch[0] : "2026";
      const yoy = prevRd.value > 0 ? (((latestRd.value - prevRd.value) / prevRd.value) * 100).toFixed(1) : "0.0";
      const msitUrl = (stats.sources || []).find((s) => /msit/i.test(s.label))?.url || "https://www.msit.go.kr/eng/bbs/view.do?sCode=eng&mId=4&bbsSeqNo=42&nttSeqNo=1159";

      const robSeries = stats.robotDensitySeries || [];
      const krRob = robSeries.find((r) => r.key === "koreaLabel")?.value || 1066;
      const avgRob = robSeries.find((r) => r.key === "avgLabel")?.value || 152;
      const robRatio = avgRob > 0 ? (krRob / avgRob).toFixed(1) : "7.0";
      const ifrUrl = (stats.sources || []).find((s) => /density/i.test(s.label))?.url || "https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany";

      const partners = ecosystem?.partnerNetwork || [];
      const partnerCount = partners.length || 32;
      const sectorCount = new Set(partners.map((p) => p.sector)).size || 6;
      const snapCount = String((stats.longitudinalSnapshots || []).length || 1).padStart(2, "0");

      kpiStripEl.innerHTML = `
        <div class="kpi-item">
          <div class="kpi-num">${escapeHtml(latestRd.value.toFixed(1))}<span class="kpi-unit">${escapeHtml(kt.rdUnit)}</span></div>
          <div class="kpi-label">${escapeHtml(fmt(kt.rdLabel, { year: rdYear, yoy }))}</div>
          <a class="kpi-meta" href="${escapeHtml(msitUrl)}" target="_blank" rel="noopener">${escapeHtml(fmt(kt.rdSrc, { year: rdYear }))}</a>
        </div>
        <div class="kpi-item">
          <div class="kpi-num">${escapeHtml(Number(krRob).toLocaleString())}<span class="kpi-unit">${escapeHtml(kt.robUnit)}</span></div>
          <div class="kpi-label">${escapeHtml(fmt(kt.robLabel, { ratio: robRatio }))}</div>
          <a class="kpi-meta" href="${escapeHtml(ifrUrl)}" target="_blank" rel="noopener">${escapeHtml(kt.robSrc)}</a>
        </div>
        <div class="kpi-item">
          <div class="kpi-num">${escapeHtml(partnerCount)}<span class="kpi-unit">${escapeHtml(kt.netUnit)}</span></div>
          <div class="kpi-label">${escapeHtml(fmt(kt.netLabel, { sectors: sectorCount }))}</div>
          <a class="kpi-meta" href="#ecosystem">${escapeHtml(kt.netSrc)}</a>
        </div>
        <div class="kpi-item">
          <div class="kpi-num">180<span class="kpi-unit">${escapeHtml(kt.lonUnit)}</span></div>
          <div class="kpi-label">${escapeHtml(fmt(kt.lonLabel, { n: snapCount }))}</div>
          <a class="kpi-meta" href="#evidence-dashboard">${escapeHtml(kt.lonSrc)}</a>
        </div>
      `;
    }

    if (ribbonEl && annual && season && monthly) {
      const concept = pickLoc(annual, "concept", lang);
      const seasonLabel = pickLoc(season, "label", lang);
      const monthFocus = pickLoc(monthly, "focus", lang);
      ribbonEl.innerHTML = `
        <span class="lr-badge">${escapeHtml(annual.year)} · ${escapeHtml(annual.code)}/15</span>
        <span class="lr-concept"><strong>${escapeHtml(concept)}</strong></span>
        <span class="lr-sep" aria-hidden="true">|</span>
        <span class="lr-season">${escapeHtml(seasonLabel)}</span>
        <span class="lr-sep" aria-hidden="true">·</span>
        <span class="lr-month">M${String(month).padStart(2, "0")}: ${escapeHtml(monthFocus)}</span>
      `;
    }

    if (tickerEl && trends?.items?.length) {
      const tickerLabels = {
        en: "Global Think-Tank Intelligence",
        ko: "글로벌 연구소 트렌드 디텍션",
        ja: "グローバル研究機関トレンド検知",
        zh: "全球智库趋势实时监测"
      };
      const label = tickerLabels[lang] || tickerLabels.en;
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

  let lastKstStamp = "";
  const runAndTrack = () => {
    const nowKst = getKstDateParts(new Date());
    lastKstStamp = `${nowKst.year}-${String(nowKst.month).padStart(2, "0")}-${String(nowKst.day).padStart(2, "0")}`;
    applyLivingState();
  };

  window.addEventListener("kists:langchange", runAndTrack);
  runAndTrack();

  const checkKstRollover = () => {
    const nowKst = getKstDateParts(new Date());
    const stamp = `${nowKst.year}-${String(nowKst.month).padStart(2, "0")}-${String(nowKst.day).padStart(2, "0")}`;
    if (lastKstStamp && stamp !== lastKstStamp) {
      runAndTrack();
    }
  };
  setInterval(checkKstRollover, 60 * 1000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkKstRollover();
  });
}
