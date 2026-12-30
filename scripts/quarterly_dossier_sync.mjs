#!/usr/bin/env node
/**
 * Quarterly Theme-Linked Dossier Sync (max 3-month cadence).
 * Reads active annual/seasonal theme from assets/data/site-config.json
 * and latest empirical metrics from assets/data/statistics.json, then
 * updates assets/docs/dossier-manifest.json when a new quarter begins.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CFG_PATH = path.join(ROOT, "assets/data/site-config.json");
const STATS_PATH = path.join(ROOT, "assets/data/statistics.json");
const MANIFEST_PATH = path.join(ROOT, "assets/docs/dossier-manifest.json");

function getKstParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  return {
    year: Number(parts.find((p) => p.type === "year")?.value || "2026"),
    month: Number(parts.find((p) => p.type === "month")?.value || "1"),
    day: Number(parts.find((p) => p.type === "day")?.value || "1")
  };
}

function getQuarterInfo(year, month) {
  const q = Math.ceil(month / 3);
  const nextYear = q === 4 ? year + 1 : year;
  const nextMonth = q === 4 ? 1 : q * 3 + 1;
  return {
    quarter: `${year}-Q${q}`,
    season: month >= 3 && month <= 5 ? "spring" : month >= 6 && month <= 8 ? "summer" : month >= 9 && month <= 11 ? "autumn" : "winter",
    nextScheduledSync: `${nextYear}-${String(nextMonth).padStart(2, "0")}-01`
  };
}

function verifyManifestPdfs(manifest) {
  const docsDir = path.join(ROOT, "assets/docs");
  const missing = [];
  let checked = 0;
  let sizesChanged = false;
  for (const [editionKey, langs] of Object.entries(manifest.editions || {})) {
    for (const [lang, meta] of Object.entries(langs || {})) {
      if (!meta?.filename) continue;
      checked += 1;
      const pdfPath = path.join(docsDir, meta.filename);
      if (!fs.existsSync(pdfPath)) {
        missing.push(`${editionKey}/${lang}:${meta.filename}`);
        continue;
      }
      const bytes = fs.statSync(pdfPath).size;
      const sizeStr = `${Math.round(bytes / 1024)} KB`;
      if (meta.bytes !== bytes || meta.size !== sizeStr) {
        meta.bytes = bytes;
        meta.size = sizeStr;
        sizesChanged = true;
      }
    }
  }
  if (missing.length > 0) {
    console.error(`[ERROR] Missing manifest PDF(s) in assets/docs/: ${missing.join(", ")}`);
    process.exit(1);
  }
  console.log(`[OK] Verified ${checked} manifest PDFs exist in assets/docs/.`);
  return sizesChanged;
}

function main() {
  const kst = getKstParts();
  const { quarter, season, nextScheduledSync } = getQuarterInfo(kst.year, kst.month);
  const force = process.argv.includes("--force");

  const manifest = fs.existsSync(MANIFEST_PATH)
    ? JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"))
    : { schemaVersion: "1.0", defaultLang: "en", refreshCadence: "quarterly", maxRefreshMonths: 3, editions: {} };

  if (!force && manifest.activeQuarter === quarter) {
    const sizesChanged = verifyManifestPdfs(manifest);
    if (sizesChanged) {
      fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
      console.log("[UPDATED] Synced actual PDF byte sizes into dossier-manifest.json.");
    } else {
      console.log(`[SKIP] dossier-manifest.json already aligned to ${quarter} (next sync: ${manifest.nextScheduledSync}).`);
    }
    return;
  }

  let themeTitleEn = manifest.activeTheme?.titleEn || "Physical AI & Sovereign R&D Readiness";
  let themeTitleKo = manifest.activeTheme?.titleKo || "피지컬 AI 및 국가 R&D 실행 준비";
  let themeCode = manifest.activeTheme?.code || "Y01/15";

  if (fs.existsSync(CFG_PATH)) {
    const cfg = JSON.parse(fs.readFileSync(CFG_PATH, "utf8"));
    const annuals = Array.isArray(cfg.annualThemes) ? cfg.annualThemes : [];
    const annual = annuals.find((t) => Number(t.year) === kst.year) || annuals[0];
    if (annual) {
      themeTitleEn = annual.conceptEn || themeTitleEn;
      themeTitleKo = annual.conceptKo || themeTitleKo;
      themeCode = `${annual.code || "Y01"}/15`;
    }
  }

  let rdBudgetLatest = null;
  if (fs.existsSync(STATS_PATH)) {
    const stats = JSON.parse(fs.readFileSync(STATS_PATH, "utf8"));
    const series = stats.rdBudgetSeries || [];
    if (series.length) rdBudgetLatest = series[series.length - 1];
  }

  manifest.defaultLang = "en";
  manifest.refreshCadence = "quarterly";
  manifest.maxRefreshMonths = 3;
  manifest.activeQuarter = quarter;
  manifest.activeTheme = {
    year: kst.year,
    season,
    code: themeCode,
    titleEn: themeTitleEn,
    titleKo: themeTitleKo
  };
  if (rdBudgetLatest) {
    manifest.latestMetrics = { rdBudgetYear: rdBudgetLatest.year, rdBudgetTrillionKrw: rdBudgetLatest.value };
  }
  manifest.lastSyncedAt = `${kst.year}-${String(kst.month).padStart(2, "0")}-${String(kst.day).padStart(2, "0")}`;
  manifest.nextScheduledSync = nextScheduledSync;

  verifyManifestPdfs(manifest);
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`[UPDATED] dossier-manifest.json -> ${quarter} (${themeTitleEn}, next sync: ${nextScheduledSync})`);
}

main();
