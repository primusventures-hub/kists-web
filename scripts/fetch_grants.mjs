#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(ROOT, "assets", "data", "grants.json");
const SNAPSHOT_DIR = path.join(ROOT, ".bak-snapshot");

const args = new Set(process.argv.slice(2));
const writeMode = args.has("--write") && !args.has("--dry-run");

const KEYWORDS = [
  "과학기술전략", "기술정책", "피지컬AI", "로보틱스",
  "자율주행", "로봇물류", "기술가치평가", "딥테크",
  "AI", "바이오", "R&D", "사업화"
];

const PRIORITY_AGENCIES = [
  "과학기술정보통신부", "과기정통부", "산업통상자원부", "산업부",
  "중소벤처기업부", "중기부", "IITP", "KEIT", "KIAT", "NRF", "창업진흥원"
];

const SEED_ITEMS = [
  {
    agency: "산업통상자원부",
    track: "로봇물류·자율주행",
    title: "자율주행 기반 물류로봇 현장실증 및 표준화 전략",
    deadline: "2027-01-24",
    url: "#contact"
  },
  {
    agency: "과학기술정보통신부",
    track: "정책연구",
    title: "피지컬 AI 시대 국가 R&D 투자 포트폴리오 재설계",
    deadline: "2027-02-05",
    url: "#contact"
  },
  {
    agency: "중소벤처기업부",
    track: "사업화·평가",
    title: "딥테크 기술가치평가 및 민간투자 연계 고도화",
    deadline: "2027-01-31",
    url: "#contact"
  }
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function makeHash(item) {
  const key = `${item.agency ?? ""}|${item.title ?? ""}|${item.url ?? ""}`
    .trim()
    .toLowerCase();
  return crypto.createHash("sha256").update(key).digest("hex").slice(0, 12);
}

export function scoreGrant(item) {
  const hay = `${item.title ?? ""} ${item.agency ?? ""} ${item.track ?? ""} ${item.summary ?? ""}`.toLowerCase();
  let score = 0;
  for (const kw of KEYWORDS) {
    if (hay.includes(kw.toLowerCase())) score += 15;
  }
  if (PRIORITY_AGENCIES.some((a) => (item.agency ?? "").includes(a))) {
    score += 20;
  }
  return Math.min(100, score);
}

export function validateItem(item) {
  const required = ["id", "agency", "track", "title", "deadline", "url"];
  for (const field of required) {
    if (typeof item[field] !== "string" || !item[field].trim()) {
      return `missing_or_invalid_${field}`;
    }
  }
  if (typeof item.fitScore !== "number" || item.fitScore < 0 || item.fitScore > 100) {
    return "invalid_fitScore";
  }
  return null;
}

async function loadExistingItems() {
  try {
    const raw = await fs.readFile(DATA_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.items) ? parsed.items : [];
  } catch {
    return [];
  }
}

async function fetchOptionalSources() {
  const envSources = (process.env.ISTS_GRANT_SOURCES || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const collected = [];
  for (const srcUrl of envSources) {
    try {
      const res = await fetch(srcUrl, {
        headers: { "User-Agent": "ISTS-GrantMonitor/1.0 (official-api-only)" },
        signal: AbortSignal.timeout(8000)
      });
      if (!res.ok) continue;
      const json = await res.json();
      if (Array.isArray(json.items)) collected.push(...json.items);
    } catch (err) {
      console.warn(`[WARN] source skipped (${srcUrl}): ${err.message}`);
    }
    await sleep(1200);
  }
  return collected;
}

async function run() {
  const existing = await loadExistingItems();
  const remote = await fetchOptionalSources();
  const rawPool = [...remote, ...(existing.length ? existing : SEED_ITEMS)];

  const seen = new Set();
  const normalized = [];
  const invalid = [];

  for (const r of rawPool) {
    const hash = makeHash(r);
    if (seen.has(hash)) continue;
    seen.add(hash);

    const item = {
      id: r.id && String(r.id).trim() ? String(r.id).trim() : `G-${hash.slice(0, 6).toUpperCase()}`,
      agency: String(r.agency || "").trim(),
      track: String(r.track || "정책연구").trim(),
      title: String(r.title || "").trim(),
      deadline: String(r.deadline || "상시").trim(),
      fitScore: scoreGrant(r),
      url: String(r.url || "#contact").trim()
    };

    const err = validateItem(item);
    if (err) {
      invalid.push({ title: item.title, reason: err });
      continue;
    }
    if (item.fitScore >= 30) normalized.push(item);
  }

  normalized.sort((a, b) => b.fitScore - a.fitScore);

  const payload = {
    updatedAt: new Date().toISOString(),
    count: normalized.length,
    items: normalized
  };

  if (writeMode) {
    await fs.mkdir(SNAPSHOT_DIR, { recursive: true });
    try {
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      await fs.copyFile(DATA_PATH, path.join(SNAPSHOT_DIR, `grants.${stamp}.json`));
    } catch {
      // 기존 파일이 없으면 백업 생략
    }
    await fs.writeFile(DATA_PATH, JSON.stringify(payload, null, 2) + "\n", "utf8");
  }

  console.log(
    JSON.stringify(
      {
        mode: writeMode ? "WRITE" : "DRY_RUN",
        target: DATA_PATH,
        validCount: normalized.length,
        invalidCount: invalid.length,
        topTitles: normalized.slice(0, 3).map((x) => `${x.agency}: ${x.title} (${x.fitScore})`)
      },
      null,
      2
    )
  );
}

run().catch((err) => {
  console.error("[ERROR]", err.message);
  process.exit(1);
});
