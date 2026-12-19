// KISTS Admin Console Controller (15-Year Routine, Hero CMS, Longitudinal Stats, 32 Partner Tracks & Audit Logs)

const TOKEN_KEY = "kists_admin_token";

let authToken = sessionStorage.getItem(TOKEN_KEY) || "";
let isPreviewMode = false;
let siteConfig = null;
let statsData = null;
let ecoData = null;
let trendsData = null;
let auditLogs = null;

const $ = (id) => document.getElementById(id);

function showToast(msg, isError = false) {
  const el = $("adm-toast");
  if (!el) return;
  el.textContent = msg;
  el.style.background = isError ? "#b91c1c" : "#0f766e";
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { el.hidden = true; }, 4200);
}

async function fetchStaticData() {
  const [c, s, e, t, a] = await Promise.all([
    fetch("../assets/data/site-config.json", { cache: "no-store" }).then((r) => r.json()),
    fetch("../assets/data/statistics.json", { cache: "no-store" }).then((r) => r.json()),
    fetch("../assets/data/ecosystem.json", { cache: "no-store" }).then((r) => r.json()),
    fetch("../assets/data/trends.json", { cache: "no-store" }).then((r) => r.json()),
    fetch("../assets/data/audit-logs.json", { cache: "no-store" }).then((r) => r.json())
  ]);
  siteConfig = c;
  statsData = s;
  ecoData = e;
  trendsData = t;
  auditLogs = a;
}

async function loadAllData() {
  await fetchStaticData();
  if (authToken && !isPreviewMode) {
    try {
      const res = await fetch("/api/admin-sync", {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      if (res.ok) {
        const json = await res.json();
        if (json.mode === "github-live" && json.data) {
          siteConfig = json.data["site-config"] || siteConfig;
          statsData = json.data.statistics || statsData;
          ecoData = json.data.ecosystem || ecoData;
          trendsData = json.data.trends || trendsData;
          auditLogs = json.data["audit-logs"] || auditLogs;
          $("adm-mode-pill").textContent = "GitHub Live Persistence · ON";
        } else {
          $("adm-mode-pill").textContent = "Authenticated · Preview Mode";
        }
      }
    } catch (_) {}
  } else {
    $("adm-mode-pill").textContent = "Local Preview Mode";
  }
  renderAll();
}

function renderAll() {
  renderRoutineTab();
  renderHeroTab();
  renderStatsTab();
  renderPartnersTab();
  renderLogsTab();
}

function renderRoutineTab() {
  if (!siteConfig) return;
  const auto = siteConfig.automation || {};
  $("auto-annual").checked = Boolean(auto.autoAnnualTheme);
  $("auto-seasonal").checked = Boolean(auto.autoSeasonalTheme);
  $("auto-monthly").checked = Boolean(auto.autoMonthlyFocus);
  $("auto-trends").checked = Boolean(auto.autoTrendDetection);

  const yearSel = $("manual-year");
  yearSel.innerHTML = `<option value="">자동(현재 연도)</option>` +
    (siteConfig.annualThemes || []).map((t) => `<option value="${t.year}">${t.year} (${t.code})</option>`).join("");
  yearSel.value = auto.manualYearOverride ? String(auto.manualYearOverride) : "";

  $("manual-season").value = auto.manualSeasonOverride || "";

  const monthSel = $("manual-month");
  monthSel.innerHTML = `<option value="">자동(현재 월)</option>` +
    Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1}월</option>`).join("");
  monthSel.value = auto.manualMonthOverride ? String(auto.manualMonthOverride) : "";

  const tbody = $("annual-themes-table").querySelector("tbody");
  tbody.innerHTML = (siteConfig.annualThemes || []).map((t, idx) => `
    <tr>
      <td><strong>${t.year}</strong></td>
      <td>${t.code}</td>
      <td><input type="text" data-ann-en="${idx}" value="${escapeAttr(t.conceptEn)}" /></td>
      <td><input type="text" data-ann-ko="${idx}" value="${escapeAttr(t.conceptKo)}" /></td>
      <td><input type="text" data-ann-focus="${idx}" value="${escapeAttr(t.focus)}" /></td>
    </tr>
  `).join("");
}

function renderHeroTab() {
  if (!siteConfig) return;
  const ov = siteConfig.heroOverride || {};
  $("hero-override-enabled").checked = Boolean(ov.enabled);
  $("hero-title-en").value = ov.titleEn || "";
  $("hero-title-ko").value = ov.titleKo || "";
  $("hero-lead-en").value = ov.leadEn || "";
  $("hero-lead-ko").value = ov.leadKo || "";
  $("hero-image").value = ov.heroImage || "../assets/media/hero-atrium.webp";
  $("hero-diagram-mode").value = ov.diagramMode || "constellation";
}

function renderStatsTab() {
  if (statsData) {
    $("stats-json-editor").value = JSON.stringify(statsData, null, 2);
  }
  if (trendsData) {
    $("trends-updated-at").textContent = trendsData.lastDetectedAt || "-";
    $("trends-list").innerHTML = (trendsData.items || []).map((item) => `
      <div class="adm-trend-item">
        <div class="adm-trend-meta">${escapeHtml(item.source)} · ${escapeHtml(item.category)} · ${escapeHtml(item.date)}</div>
        <a href="${escapeAttr(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.titleEn)}</a>
        <div class="adm-muted" style="margin:0;">${escapeHtml(item.titleKo || "")}</div>
      </div>
    `).join("");
  }
}

function renderPartnersTab() {
  if (!ecoData) return;
  const tbody = $("partners-table").querySelector("tbody");
  const stageOptions = (ecoData.processStages || []).map((s) => `<option value="${s.id}">${s.step} · ${s.labelKo}</option>`).join("");
  tbody.innerHTML = (ecoData.partnerNetwork || []).map((p, idx) => `
    <tr>
      <td><strong>${escapeHtml(p.id)}</strong></td>
      <td>${escapeHtml(p.sector)}</td>
      <td><input type="text" data-p-en="${idx}" value="${escapeAttr(p.nameEn)}" /></td>
      <td><input type="text" data-p-ko="${idx}" value="${escapeAttr(p.nameKo)}" /></td>
      <td><select data-p-stage="${idx}">${stageOptions}</select></td>
      <td><input type="text" data-p-status="${idx}" value="${escapeAttr(p.status)}" style="min-width:95px;" /></td>
    </tr>
  `).join("");
  (ecoData.partnerNetwork || []).forEach((p, idx) => {
    const sel = tbody.querySelector(`[data-p-stage="${idx}"]`);
    if (sel) sel.value = p.stage;
  });
}

function renderLogsTab() {
  const emailTbody = $("email-logs-table").querySelector("tbody");
  const uxTbody = $("ux-logs-table").querySelector("tbody");
  const emails = auditLogs?.emailLogs || [];
  const ux = auditLogs?.uxChangeLogs || [];

  emailTbody.innerHTML = emails.map((m) => `
    <tr>
      <td>${escapeHtml(String(m.timestamp || "").slice(0, 19).replace("T", " "))}</td>
      <td>${escapeHtml(String(m.lang || "").toUpperCase())}</td>
      <td>${escapeHtml(m.organization || "-")}</td>
      <td>${escapeHtml(m.topic || "-")}</td>
      <td>${escapeHtml(m.status || "-")}</td>
    </tr>
  `).join("") || `<tr><td colspan="5">기록 없음</td></tr>`;

  uxTbody.innerHTML = ux.map((u) => `
    <tr>
      <td>${escapeHtml(String(u.timestamp || "").slice(0, 19).replace("T", " "))}</td>
      <td>${escapeHtml(u.mode || "-")}</td>
      <td>${escapeHtml(u.scope || "-")}</td>
      <td>${escapeHtml(u.summary || "-")}</td>
    </tr>
  `).join("") || `<tr><td colspan="4">기록 없음</td></tr>`;
}

function collectSiteConfigFromForm() {
  siteConfig.automation = {
    autoAnnualTheme: $("auto-annual").checked,
    autoSeasonalTheme: $("auto-seasonal").checked,
    autoMonthlyFocus: $("auto-monthly").checked,
    autoTrendDetection: $("auto-trends").checked,
    manualYearOverride: $("manual-year").value ? Number($("manual-year").value) : null,
    manualSeasonOverride: $("manual-season").value || null,
    manualMonthOverride: $("manual-month").value ? Number($("manual-month").value) : null
  };
  (siteConfig.annualThemes || []).forEach((t, idx) => {
    const en = document.querySelector(`[data-ann-en="${idx}"]`)?.value;
    const ko = document.querySelector(`[data-ann-ko="${idx}"]`)?.value;
    const fc = document.querySelector(`[data-ann-focus="${idx}"]`)?.value;
    if (en !== undefined) t.conceptEn = en;
    if (ko !== undefined) t.conceptKo = ko;
    if (fc !== undefined) t.focus = fc;
  });
  siteConfig.heroOverride = {
    enabled: $("hero-override-enabled").checked,
    titleEn: $("hero-title-en").value.trim(),
    titleKo: $("hero-title-ko").value.trim(),
    leadEn: $("hero-lead-en").value.trim(),
    leadKo: $("hero-lead-ko").value.trim(),
    heroImage: $("hero-image").value.trim() || "../assets/media/hero-atrium.webp",
    diagramMode: $("hero-diagram-mode").value
  };
  return siteConfig;
}

function collectEcosystemFromForm() {
  (ecoData.partnerNetwork || []).forEach((p, idx) => {
    p.nameEn = document.querySelector(`[data-p-en="${idx}"]`)?.value || p.nameEn;
    p.nameKo = document.querySelector(`[data-p-ko="${idx}"]`)?.value || p.nameKo;
    p.stage = document.querySelector(`[data-p-stage="${idx}"]`)?.value || p.stage;
    p.status = document.querySelector(`[data-p-status="${idx}"]`)?.value || p.status;
  });
  return ecoData;
}

async function syncTarget(target, payload, summary) {
  if (target === "site-config") localStorage.setItem("kists_admin_preview_config", JSON.stringify(payload));
  if (target === "statistics") localStorage.setItem("kists_admin_preview_stats", JSON.stringify(payload));
  if (target === "ecosystem") localStorage.setItem("kists_admin_preview_ecosystem", JSON.stringify(payload));

  if (!authToken || isPreviewMode) {
    showToast("브라우저 프리뷰에 즉시 반영되었습니다. Live Site를 새로고침해 확인하세요.");
    return;
  }

  try {
    const res = await fetch("/api/admin-sync", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`
      },
      body: JSON.stringify({ target, payload, summary, mode: "manual" })
    });
    const out = await res.json();
    if (res.ok && out.ok) {
      if (out.persisted) {
        showToast(`GitHub 커밋 완료 (${String(out.commitSha || "").slice(0, 7)}) — Vercel 자동 배포가 시작됩니다.`);
        await loadAllData();
      } else {
        showToast(out.message || "로컬 프리뷰에 저장되었습니다.");
      }
    } else {
      showToast(out.error || "저장 중 오류가 발생했습니다.", true);
    }
  } catch (err) {
    showToast(`네트워크 오류: ${err.message}`, true);
  }
}

function escapeHtml(v) {
  return String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeAttr(v) {
  return escapeHtml(v).replace(/"/g, "&quot;");
}

function enterApp() {
  $("adm-auth-box").hidden = true;
  $("adm-app").hidden = false;
  $("adm-logout").hidden = false;
  loadAllData();
}

// Event bindings
document.querySelectorAll(".adm-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".adm-tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".adm-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.querySelector(`[data-panel="${btn.dataset.tab}"]`)?.classList.add("active");
  });
});

$("adm-login-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const password = $("adm-password").value;
  $("adm-auth-msg").textContent = "인증 확인 중...";
  try {
    const res = await fetch("/api/admin-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    const data = await res.json();
    if (res.ok && data.ok && data.token) {
      authToken = data.token;
      isPreviewMode = false;
      sessionStorage.setItem(TOKEN_KEY, authToken);
      enterApp();
    } else {
      $("adm-auth-msg").textContent = data.error || "인증 실패";
    }
  } catch (_) {
    $("adm-auth-msg").textContent = "로컬 정적 서버에서는 /api/admin-auth가 비활성입니다. '로컬 프리뷰 모드로 열기'를 사용해 주세요.";
  }
});

$("adm-preview-enter")?.addEventListener("click", () => {
  isPreviewMode = true;
  enterApp();
});

$("adm-logout")?.addEventListener("click", () => {
  authToken = "";
  isPreviewMode = false;
  sessionStorage.removeItem(TOKEN_KEY);
  $("adm-app").hidden = true;
  $("adm-auth-box").hidden = false;
  $("adm-logout").hidden = true;
});

document.querySelectorAll("[data-preview-config]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cfg = collectSiteConfigFromForm();
    localStorage.setItem("kists_admin_preview_config", JSON.stringify(cfg));
    showToast("15년 루틴·메인 설정이 브라우저 프리뷰에 반영되었습니다.");
  });
});

$("save-routine-btn")?.addEventListener("click", () => {
  const cfg = collectSiteConfigFromForm();
  syncTarget("site-config", cfg, "Updated 15-year annual/seasonal/monthly routine settings");
});

$("save-hero-btn")?.addEventListener("click", () => {
  const cfg = collectSiteConfigFromForm();
  syncTarget("site-config", cfg, "Updated Hero title/lead/media/diagram CMS settings");
});

$("add-snapshot-btn")?.addEventListener("click", () => {
  try {
    statsData = JSON.parse($("stats-json-editor").value);
    const snap = {
      period: $("snap-period").value.trim() || new Date().toISOString().slice(0, 7),
      detectedAt: new Date().toISOString(),
      koreaRdTrillionKrw: Number($("snap-rd").value) || 35.3,
      koreaRobotDensity: Number($("snap-density").value) || 1066,
      globalRobotInstallsK: Number($("snap-installs").value) || 603,
      note: $("snap-note").value.trim() || "Admin longitudinal update"
    };
    statsData.longitudinalSnapshots = [snap, ...(statsData.longitudinalSnapshots || [])].slice(0, 180);
    statsData.lastDetectedAt = snap.detectedAt;
    $("stats-json-editor").value = JSON.stringify(statsData, null, 2);
    showToast(`스냅샷(${snap.period})이 JSON에 추가되었습니다. '저장·반영'을 눌러 확정하세요.`);
  } catch (err) {
    showToast(`JSON 형식 오류: ${err.message}`, true);
  }
});

$("preview-stats-btn")?.addEventListener("click", () => {
  try {
    statsData = JSON.parse($("stats-json-editor").value);
    localStorage.setItem("kists_admin_preview_stats", JSON.stringify(statsData));
    showToast("통계 데이터가 브라우저 프리뷰에 반영되었습니다.");
  } catch (err) {
    showToast(`JSON 오류: ${err.message}`, true);
  }
});

$("save-stats-btn")?.addEventListener("click", () => {
  try {
    statsData = JSON.parse($("stats-json-editor").value);
    syncTarget("statistics", statsData, "Updated 15-year longitudinal statistics & benchmarks");
  } catch (err) {
    showToast(`JSON 오류: ${err.message}`, true);
  }
});

$("preview-eco-btn")?.addEventListener("click", () => {
  const eco = collectEcosystemFromForm();
  localStorage.setItem("kists_admin_preview_ecosystem", JSON.stringify(eco));
  showToast("32개 협력 R&D 트랙이 브라우저 프리뷰에 반영되었습니다.");
});

$("save-eco-btn")?.addEventListener("click", () => {
  const eco = collectEcosystemFromForm();
  syncTarget("ecosystem", eco, "Updated 32-track partner network & R&D stages");
});

// Initial session check
(async () => {
  try {
    const res = await fetch("/api/admin-auth", {
      headers: authToken ? { Authorization: `Bearer ${authToken}` } : {}
    });
    if (res.ok) {
      const st = await res.json();
      if (st.authenticated) {
        enterApp();
        return;
      }
      $("adm-mode-pill").textContent = st.configured ? "Admin Auth Ready" : "Set ADMIN_PASSWORD on Vercel";
    } else {
      $("adm-mode-pill").textContent = "Local Preview Ready";
    }
  } catch (_) {
    $("adm-mode-pill").textContent = "Local Preview Ready";
  }
})();
