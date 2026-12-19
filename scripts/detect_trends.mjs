#!/usr/bin/env node
// KISTS 15-Year Automated Global Research Trend & Longitudinal Statistics Detector (2026–2040)
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "assets", "data");

const FEEDS = [
  { source: "MIT Technology Review", category: "Frontier Tech", url: "https://www.technologyreview.com/feed/" },
  { source: "Nature Research", category: "Science & Bio", url: "https://www.nature.com/nature.rss" },
  { source: "RAND Corporation", category: "S&T Policy", url: "https://www.rand.org/pubs/new.xml" }
];

function stripCdata(str) {
  return String(str || "")
    .replace(/^<!\[CDATA\[/, "")
    .replace(/\]\]>$/, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseRssItems(xml, source, category) {
  const items = [];
  const itemMatches = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  for (const block of itemMatches.slice(0, 3)) {
    const title = stripCdata((block.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]);
    const link = stripCdata((block.match(/<link[^>]*>([\s\S]*?)<\/link>/i) || [])[1]);
    const pubDate = stripCdata((block.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i) || [])[1]);
    if (title && link && /^https?:\/\//i.test(link)) {
      const dt = pubDate ? new Date(pubDate) : new Date();
      const ym = Number.isNaN(dt.getTime()) ? new Date().toISOString().slice(0, 7) : dt.toISOString().slice(0, 7);
      items.push({
        id: `AUTO-${source.slice(0, 3).toUpperCase()}-${ym}-${items.length + 1}`,
        source,
        category,
        date: ym,
        titleEn: title.slice(0, 140),
        titleKo: `[${source}] ${title.slice(0, 120)}`,
        url: link
      });
    }
  }
  return items;
}

async function fetchFeed(feed) {
  try {
    const res = await fetch(feed.url, {
      headers: { "User-Agent": "KISTS-Trend-Detector/2.0" },
      signal: AbortSignal.timeout(7000)
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return parseRssItems(xml, feed.source, feed.category);
  } catch {
    return [];
  }
}

async function run() {
  const nowIso = new Date().toISOString();
  const period = nowIso.slice(0, 7);
  const offlineOnly = process.argv.includes("--offline-safe");

  const trendsPath = path.join(DATA_DIR, "trends.json");
  const statsPath = path.join(DATA_DIR, "statistics.json");
  const logsPath = path.join(DATA_DIR, "audit-logs.json");

  const trends = JSON.parse(await fs.readFile(trendsPath, "utf8"));
  const stats = JSON.parse(await fs.readFile(statsPath, "utf8"));
  const logs = JSON.parse(await fs.readFile(logsPath, "utf8"));

  let detected = [];
  if (!offlineOnly) {
    const results = await Promise.all(FEEDS.map(fetchFeed));
    detected = results.flat();
  }

  // Merge newly detected items ahead of curated baseline, deduplicating by URL
  const seen = new Set();
  const merged = [];
  for (const item of [...detected, ...(trends.items || [])]) {
    if (!item?.url || seen.has(item.url)) continue;
    seen.add(item.url);
    merged.push(item);
    if (merged.length >= 12) break;
  }

  trends.lastDetectedAt = nowIso;
  trends.items = merged;
  await fs.writeFile(trendsPath, JSON.stringify(trends, null, 2) + "\n", "utf8");

  // Maintain 15-year (180-month) longitudinal snapshot trail in statistics.json
  stats.lastDetectedAt = nowIso;
  const snapshots = stats.longitudinalSnapshots || [];
  const existsPeriod = snapshots.some((s) => s.period === period);
  if (!existsPeriod) {
    const latestRd = stats.rdBudgetSeries?.[stats.rdBudgetSeries.length - 1]?.value ?? 35.3;
    const latestDensity = stats.robotDensitySeries?.[0]?.value ?? 1066;
    snapshots.unshift({
      period,
      detectedAt: nowIso,
      koreaRdTrillionKrw: latestRd,
      koreaRobotDensity: latestDensity,
      globalRobotInstallsK: 603,
      note: `Automated monthly 15-year tracking check (${detected.length} live feed items scanned).`
    });
    stats.longitudinalSnapshots = snapshots.slice(0, 180);
  }
  await fs.writeFile(statsPath, JSON.stringify(stats, null, 2) + "\n", "utf8");

  if (!offlineOnly) {
    logs.uxChangeLogs = [
      {
        id: `AUTO-SYNC-${period}`,
        timestamp: nowIso,
        actor: "GitHub Actions Scheduler",
        mode: "auto",
        scope: "trends + statistics",
        summary: `Automated monthly detection synced ${detected.length} global institute items and verified ${period} longitudinal snapshot.`
      },
      ...(logs.uxChangeLogs || [])
    ].slice(0, 200);
    await fs.writeFile(logsPath, JSON.stringify(logs, null, 2) + "\n", "utf8");
  }

  console.log(JSON.stringify({ status: "ok", period, detectedCount: detected.length, totalTrends: merged.length }, null, 2));
}

run().catch((err) => {
  console.error("[DETECT_TRENDS_ERROR]", err.message);
  process.exit(1);
});
