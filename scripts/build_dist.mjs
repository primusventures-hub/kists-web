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
  "track-bio-deeptech.webp"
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

  await rewriteAssetPaths(path.join(DIST_DIR, "index.html"));
  await rewriteAssetPaths(path.join(DIST_DIR, "scripts", "grants-ui.js"));
  await rewriteAssetPaths(path.join(DIST_DIR, "scripts", "i18n.js"));
  await rewriteAssetPaths(path.join(DIST_DIR, "scripts", "main.js"));

  const robotsTxt = [
    "User-agent: *",
    "Allow: /",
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
        rewrittenFiles: ["dist/index.html", "dist/scripts/grants-ui.js", "dist/scripts/main.js"],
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
