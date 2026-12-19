import { t } from "./i18n.js";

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

  const items = payload.items?.length ? payload.items : [
    { id: "G-01", agency: "산업통상자원부", track: "로봇물류·자율주행", title: "자율주행 기반 물류로봇 현장실증 및 표준화 전략", deadline: "2027-01-24", fitScore: 95, url: "#inquiry" },
    { id: "G-02", agency: "과학기술정보통신부", track: "정책연구", title: "피지컬 AI 시대 국가 R&D 투자 포트폴리오 재설계", deadline: "2027-02-05", fitScore: 90, url: "#inquiry" },
    { id: "G-03", agency: "중소벤처기업부", track: "사업화·평가", title: "딥테크 기술가치평가 및 민간투자 연계 고도화", deadline: "2027-01-31", fitScore: 80, url: "#inquiry" }
  ];

  const render = () => {
    const ag = agencySel?.value || "all";
    const tr = trackSel?.value || "all";
    const kw = (keywordInput?.value || "").trim().toLowerCase();
    const fitLabel = t("grants.fit");
    const deadlineLabel = t("grants.deadline");
    const ctaLabel = t("grants.cta");
    const emptyLabel = t("grants.empty");

    const filtered = items.filter((i) => {
      const agencyOk = ag === "all" || i.agency === ag;
      const trackOk = tr === "all" || i.track === tr;
      const kwOk = !kw || `${i.agency} ${i.track} ${i.title}`.toLowerCase().includes(kw);
      return agencyOk && trackOk && kwOk;
    });

    listEl.innerHTML = filtered.map((i) => {
      const score = Math.max(0, Math.min(100, Number(i.fitScore) || 0));
      const targetUrl = i.url === "#contact" ? "#inquiry" : i.url;
      return `
        <article class="card">
          <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;align-items:center;">
            <span class="tag" style="margin-bottom:0;">${escapeHtml(i.agency)} · ${escapeHtml(i.track)}</span>
            <strong style="color:var(--ists-navy);font-size:0.84rem;">${escapeHtml(fitLabel)} ${escapeHtml(score)}</strong>
          </div>
          <h3>${escapeHtml(i.title)}</h3>
          <p style="margin-top:8px;font-size:0.86rem;">${escapeHtml(deadlineLabel)}: ${escapeHtml(i.deadline)}</p>
          <div class="score-bar" aria-hidden="true"><div class="score-bar-fill" style="width:${score}%;"></div></div>
          <a href="${escapeHtml(targetUrl)}" style="display:inline-block;margin-top:14px;color:var(--ists-blue);font-weight:700;font-size:0.87rem;text-decoration:none;">${escapeHtml(ctaLabel)}</a>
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
