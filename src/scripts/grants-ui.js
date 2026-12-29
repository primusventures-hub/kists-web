import { t, getCurrentLang } from "./i18n.js";

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function initGrantsSection() {
  const listEl = document.getElementById("grants-list");
  const agencySel = document.getElementById("grant-agency");
  const trackSel = document.getElementById("grant-track");
  const keywordInput = document.getElementById("grant-keyword");
  if (!listEl) return;

  let payload = { items: [] };
  try {
    const res = await fetch("../assets/data/grants.json", { cache: "no-store" });
    if (res.ok) payload = await res.json();
  } catch (_) {}

  const items = payload.items?.length ? payload.items : [];

  const render = () => {
    const lang = typeof getCurrentLang === "function" ? getCurrentLang() : "en";
    const isKo = lang === "ko";
    const ag = agencySel?.value || "all";
    const tr = trackSel?.value || "all";
    const kw = (keywordInput?.value || "").trim().toLowerCase();
    const fitLabel = t("grants.fit");
    const deadlineLabel = t("grants.deadline");
    const ctaLabel = t("grants.cta");
    const emptyLabel = t("grants.empty");
    const portalLabel = lang === "ko" ? "공식 포털 ↗" : lang === "ja" ? "公式ポータル ↗" : lang === "zh" ? "官方门户 ↗" : "Portal ↗";

    const filtered = items.filter((i) => {
      const agencyOk = ag === "all" || i.agency === ag;
      const trackOk = tr === "all" || i.track === tr;
      const haystack = `${i.agency} ${i.track} ${i.title} ${i.titleEn || ""} ${i.titleJa || ""} ${i.titleZh || ""} ${i.summary || ""} ${i.summaryEn || ""} ${i.summaryJa || ""} ${i.summaryZh || ""} ${i.programType || ""}`.toLowerCase();
      const kwOk = !kw || haystack.includes(kw);
      return agencyOk && trackOk && kwOk;
    });

    listEl.innerHTML = filtered.map((i) => {
      const score = Math.max(0, Math.min(100, Number(i.fitScore) || 0));
      const targetUrl = i.url === "#contact" ? "#inquiry" : (i.url || "#inquiry");
      const title = lang === "ko" ? i.title : lang === "ja" ? (i.titleJa || i.titleEn || i.title) : lang === "zh" ? (i.titleZh || i.titleEn || i.title) : (i.titleEn || i.title);
      const summary = lang === "ko" ? (i.summary || "") : lang === "ja" ? (i.summaryJa || i.summaryEn || i.summary || "") : lang === "zh" ? (i.summaryZh || i.summaryEn || i.summary || "") : (i.summaryEn || i.summary || "");
      return `
        <article class="card">
          <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;align-items:center;flex-wrap:wrap;">
            <span class="tag" style="margin-bottom:0;">${escapeHtml(i.agency)} · ${escapeHtml(i.track)}</span>
            <strong style="color:var(--ists-navy);font-size:0.84rem;">${escapeHtml(fitLabel)} ${escapeHtml(score)}</strong>
          </div>
          <h3>${escapeHtml(title)}</h3>
          ${summary ? `<p style="margin-top:8px;font-size:0.84rem;color:#475569;line-height:1.5;">${escapeHtml(summary)}</p>` : ""}
          <p style="margin-top:10px;font-size:0.82rem;color:#334155;">${i.programType ? `<strong>${escapeHtml(i.programType)}</strong> · ` : ""}${escapeHtml(deadlineLabel)}: ${escapeHtml(i.deadline)}</p>
          <div class="score-bar" aria-hidden="true"><div class="score-bar-fill" style="width:${score}%;"></div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;">
            <a href="${escapeHtml(targetUrl)}" style="color:var(--ists-blue);font-weight:700;font-size:0.86rem;text-decoration:none;">${escapeHtml(ctaLabel)}</a>
            ${i.portalUrl ? `<a href="${escapeHtml(i.portalUrl)}" target="_blank" rel="noopener noreferrer" style="color:#64748b;font-weight:600;font-size:0.78rem;text-decoration:none;">${escapeHtml(portalLabel)}</a>` : ""}
          </div>
        </article>
      `;
    }).join("") || `<p class="section-desc">${escapeHtml(emptyLabel)}</p>`;
  };

  agencySel?.addEventListener("change", render);
  trackSel?.addEventListener("change", render);
  keywordInput?.addEventListener("input", render);
  window.addEventListener("kists:langchange", render);
  render();
}
