import { getCurrentLang } from "./i18n.js";

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function pickTitle(item, lang) {
  if (lang === "ko") return item.titleKo || item.titleEn;
  if (lang === "ja") return item.titleJa || item.titleEn || item.titleKo;
  if (lang === "zh") return item.titleZh || item.titleEn || item.titleKo;
  return item.titleEn || item.titleKo;
}

const CAT_LABELS = {
  en: {
    all: "All Briefs",
    market: "Market & VC",
    policy: "Policy & Foresight",
    robotics: "Physical AI & R&D",
    evaluation: "Evaluation & IR",
    readMore: "Read Full Brief →",
    sourceLink: "Source ↗"
  },
  ko: {
    all: "전체 브리프",
    market: "시장·VC 인텔리전스",
    policy: "정책·기술예측",
    robotics: "피지컬 AI·국가 R&D",
    evaluation: "평가·기술가치",
    readMore: "핵심 브리프 보기 →",
    sourceLink: "원문 리포트 ↗"
  },
  ja: {
    all: "すべて",
    market: "市場・VC",
    policy: "政策・技術予測",
    robotics: "フィジカルAI・R&D",
    evaluation: "評価・価値算定",
    readMore: "ブリーフを読む →",
    sourceLink: "原文 ↗"
  },
  zh: {
    all: "全部简报",
    market: "市场与投融资",
    policy: "政策与前瞻",
    robotics: "具身智能与研发",
    evaluation: "评估与估值",
    readMore: "查看简报 →",
    sourceLink: "原文报告 ↗"
  }
};

export async function initInsightsSection() {
  const gridEl = document.getElementById("insights-grid");
  const filterBar = document.getElementById("insights-filter-bar");
  if (!gridEl) return;

  let payload = { items: [] };
  try {
    const res = await fetch("../assets/data/insights.json", { cache: "no-store" });
    if (res.ok) payload = await res.json();
  } catch (_) {}

  const items = Array.isArray(payload.items) ? payload.items : [];
  let activeCat = "all";

  const renderFilters = (lang) => {
    if (!filterBar) return;
    const labels = CAT_LABELS[lang] || CAT_LABELS.en;
    const cats = ["all", "market", "policy", "robotics", "evaluation"];
    filterBar.innerHTML = cats.map((cat) => {
      const isActive = activeCat === cat;
      return `<button type="button" class="filter-btn${isActive ? " active" : ""}" data-insight-cat="${cat}">${escapeHtml(labels[cat])}</button>`;
    }).join("");
  };

  const renderGrid = () => {
    const lang = typeof getCurrentLang === "function" ? getCurrentLang() : "en";
    const isKo = lang === "ko";
    const labels = CAT_LABELS[lang] || CAT_LABELS.en;
    renderFilters(lang);

    const filtered = activeCat === "all"
      ? items
      : items.filter((i) => i.category === activeCat);

    gridEl.innerHTML = filtered.map((item) => {
      const title = pickTitle(item, lang);
      const cap = lang === "ko" ? "Ko" : lang === "ja" ? "Ja" : lang === "zh" ? "Zh" : "En";
      const summary = item["summary" + cap] || item.summaryEn || item.summaryKo;
      const body = item["body" + cap] || item.bodyEn || item.bodyKo;
      const isExternal = /^https?:\/\//i.test(item.url || "");
      const bodyWithSource = isExternal ? `${body}\n\nSource: ${item.url}` : body;

      return `
        <article class="card insight-card" style="cursor:default;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
              <span class="tag" style="margin-bottom:0;">${escapeHtml(item.sourceShort || item.source)}</span>
              <span class="insight-meta" style="margin-bottom:0;">${escapeHtml(item.date)}</span>
            </div>
            <h3>${escapeHtml(title)}</h3>
            <p style="margin-top:8px;font-size:0.86rem;color:#475569;line-height:1.55;">${escapeHtml(summary)}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px;padding-top:12px;border-top:1px solid #e2e8f0;">
            <button
              type="button"
              class="insight-cta"
              style="margin-top:0;background:none;border:0;padding:0;font:inherit;cursor:pointer;"
              aria-haspopup="dialog"
              aria-controls="insight-modal"
              data-modal-title="${escapeHtml(title)}"
              data-modal-body="${escapeHtml(bodyWithSource)}"
            >${escapeHtml(labels.readMore)}</button>
            ${isExternal ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" style="color:#64748b;font-weight:600;font-size:0.78rem;text-decoration:none;">${escapeHtml(labels.sourceLink)}</a>` : ""}
          </div>
        </article>
      `;
    }).join("");
  };

  filterBar?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-insight-cat]");
    if (!btn) return;
    activeCat = btn.dataset.insightCat || "all";
    renderGrid();
  });

  window.addEventListener("kists:langchange", renderGrid);
  renderGrid();
}
