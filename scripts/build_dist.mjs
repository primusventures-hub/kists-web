#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC_DIR = path.join(ROOT, "src");
const ASSETS_DIR = path.join(ROOT, "assets");
const DIST_DIR = path.join(ROOT, "dist");

const EXPECTED_MEDIA = [
  "hero-atrium.webp",
  "track-ai-robotics.webp",
  "track-logistics-twin.webp",
  "track-bio-deeptech.webp",
  "team-ai-robotics.webp",
  "team-bio-sdl.webp",
  "team-policy-roundtable.webp",
  "team-valuation-advisory.webp"
];

const REWRITE_TARGETS = [
  "index.html",
  "admin.html",
  "privacy.html",
  "domain-physical-ai.html",
  "domain-ai-bio.html",
  "domain-smart-logistics.html",
  "domain-national-rd.html",
  "domain-valuation-ir.html",
  "domain-semicon-energy.html",
  "domain-living-twin.html",
  path.join("scripts", "grants-ui.js"),
  path.join("scripts", "i18n.js"),
  path.join("scripts", "main.js"),
  path.join("scripts", "tracks-data.js"),
  path.join("scripts", "living-engine.js"),
  path.join("scripts", "hero-accordion.js"),
  path.join("scripts", "ecosystem-ui.js"),
  path.join("scripts", "domain-page.js"),
  path.join("scripts", "admin.js")
];

const EXPECTED_BROCHURE = "과학기술전략연구원(KISTS)_기관소개서_2026.pdf";

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function rewriteAssetPaths(filePath) {
  if (!(await exists(filePath))) return;
  const raw = await fs.readFile(filePath, "utf8");
  const updated = raw.replace(/\.\.\/assets\//g, "./assets/");
  if (updated !== raw) {
    await fs.writeFile(filePath, updated, "utf8");
  }
}

async function build() {
  await fs.mkdir(DIST_DIR, { recursive: true });
  await fs.cp(SRC_DIR, DIST_DIR, { recursive: true, force: true });
  await fs.cp(ASSETS_DIR, path.join(DIST_DIR, "assets"), { recursive: true, force: true });

  for (const rel of REWRITE_TARGETS) {
    await rewriteAssetPaths(path.join(DIST_DIR, rel));
  }

  const robotsTxt = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /admin.html",
    ""
  ].join("\n");
  await fs.writeFile(path.join(DIST_DIR, "robots.txt"), robotsTxt, "utf8");
  await fs.writeFile(path.join(DIST_DIR, ".nojekyll"), "", "utf8");

  const mediaStatus = {};
  for (const name of EXPECTED_MEDIA) {
    mediaStatus[name] = (await exists(path.join(DIST_DIR, "assets", "media", name)))
      ? "present"
      : "fallback_active";
  }

  const brochurePresent = await exists(
    path.join(DIST_DIR, "assets", "docs", EXPECTED_BROCHURE)
  );

  console.log(
    JSON.stringify(
      {
        status: "ok",
        distDir: DIST_DIR,
        rewrittenFiles: REWRITE_TARGETS.map((f) => `dist/${f}`),
        mediaStatus,
        brochureStatus: brochurePresent ? "present" : "missing_notice_active"
      },
      null,
      2
    )
  );
}

build().catch((err) => {
  console.error("[BUILD_ERROR]", err.message);
  process.exit(1);
});
