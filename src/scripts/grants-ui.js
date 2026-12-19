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
  if (!listEl) return;

  let payload = { items: [] };
  try {
    const res = await fetch("../assets/data/grants.json", { cache: "no-store" });
    if (res.ok) payload = await res.json();
  } catch (_) {}

  const items = payload.items?.length ? payload.items : [
    { id: "G-01", agency: "산업통상자원부", track: "로봇물류·자율주행", title: "자율주행 기반 물류로봇 현장실증 및 표준화 전략", deadline: "2027-01-24", fitScore: 95, url: "#contact" },
    { id: "G-02", agency: "과학기술정보통신부", track: "정책연구", title: "피지컬 AI 시대 국가 R&D 투자 포트폴리오 재설계", deadline: "2027-02-05", fitScore: 90, url: "#contact" },
    { id: "G-03", agency: "중소벤처기업부", track: "사업화·평가", title: "딥테크 기술가치평가 및 민간투자 연계 고도화", deadline: "2027-01-31", fitScore: 80, url: "#contact" }
  ];

  const render = () => {
    const ag = agencySel?.value || "all";
    const tr = trackSel?.value || "all";
    const filtered = items.filter((i) => (ag === "all" || i.agency === ag) && (tr === "all" || i.track === tr));
    listEl.innerHTML = filtered.map((i) => `
      <article class="card">
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <span class="tag">${escapeHtml(i.agency)} · ${escapeHtml(i.track)}</span>
          <strong style="color:var(--ists-navy);font-size:0.85rem;">적합도 ${escapeHtml(i.fitScore)}</strong>
        </div>
        <h3>${escapeHtml(i.title)}</h3>
        <p style="margin-top:8px;font-size:0.86rem;">마감: ${escapeHtml(i.deadline)}</p>
        <a href="${escapeHtml(i.url)}" style="display:inline-block;margin-top:12px;color:var(--ists-blue);font-weight:600;font-size:0.88rem;text-decoration:none;">공고·자문 검토 →</a>
      </article>
    `).join("") || `<p class="section-desc">선택한 조건에 맞는 과제가 없습니다.</p>`;
  };
  agencySel?.addEventListener("change", render);
  trackSel?.addEventListener("change", render);
  render();
}
