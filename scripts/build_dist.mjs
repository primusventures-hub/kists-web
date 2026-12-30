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
  "team-valuation-advisory.webp",
  "fellow-lead.webp",
  "fellow-jung.webp",
  "fellow-yeo.webp",
  "fellow-moon.webp",
  "fellow-park.webp",
  "fellow-vijay.webp",
  "fellow-michael.webp"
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
  path.join("scripts", "admin.js"),
  path.join("assets", "docs", "dossier-manifest.json")
];

const EXPECTED_BROCHURE = "KISTS_Institute_Profile_2026_EN.pdf";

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
  await fs.rm(path.join(DIST_DIR, "assets", "docs"), { recursive: true, force: true });
  await fs.cp(SRC_DIR, DIST_DIR, { recursive: true, force: true });
  await fs.cp(ASSETS_DIR, path.join(DIST_DIR, "assets"), { recursive: true, force: true });

  for (const rel of REWRITE_TARGETS) {
    await rewriteAssetPaths(path.join(DIST_DIR, rel));
  }

  const siteOrigin = "https://www.kists.kr";
  const blockedBots = [
    "GPTBot", "ChatGPT-User", "CCBot", "ClaudeBot", "anthropic-ai",
    "Google-Extended", "Bytespider", "PetalBot", "Amazonbot",
    "PerplexityBot", "AhrefsBot", "SemrushBot", "MJ12bot", "DotBot"
  ];
  const robotsTxt = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /admin.html",
    "Disallow: /privacy",
    "Disallow: /privacy.html",
    "Disallow: /api/",
    "",
    ...blockedBots.flatMap((b) => [`User-agent: ${b}`, "Disallow: /", ""]),
    `Sitemap: ${siteOrigin}/sitemap.xml`,
    ""
  ].join("\n");
  await fs.writeFile(path.join(DIST_DIR, "robots.txt"), robotsTxt, "utf8");

  const today = new Date().toISOString().slice(0, 10);
  const sitemapEntries = [
    { loc: `${siteOrigin}/`, changefreq: "weekly", priority: "1.0" },
    { loc: `${siteOrigin}/domain-physical-ai`, changefreq: "monthly", priority: "0.9" },
    { loc: `${siteOrigin}/domain-ai-bio`, changefreq: "monthly", priority: "0.9" },
    { loc: `${siteOrigin}/domain-smart-logistics`, changefreq: "monthly", priority: "0.9" },
    { loc: `${siteOrigin}/domain-national-rd`, changefreq: "monthly", priority: "0.9" },
    { loc: `${siteOrigin}/domain-valuation-ir`, changefreq: "monthly", priority: "0.9" },
    { loc: `${siteOrigin}/domain-semicon-energy`, changefreq: "monthly", priority: "0.9" },
    { loc: `${siteOrigin}/domain-living-twin`, changefreq: "monthly", priority: "0.9" },
  ];
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries.map(
      (entry) =>
        `  <url>\n    <loc>${entry.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    ),
    "</urlset>",
    ""
  ].join("\n");
  await fs.writeFile(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8");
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

  const distDocsDir = path.join(DIST_DIR, "assets", "docs");
  const manifestPath = path.join(distDocsDir, "dossier-manifest.json");
  if (!(await exists(manifestPath))) {
    throw new Error("Missing dist/assets/docs/dossier-manifest.json");
  }
  const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
  const missingPdfs = [];
  const verifiedPdfs = [];
  for (const [editionKey, langs] of Object.entries(manifest.editions || {})) {
    for (const [lang, meta] of Object.entries(langs || {})) {
      if (!meta?.filename) continue;
      const target = path.join(distDocsDir, meta.filename);
      if (await exists(target)) {
        verifiedPdfs.push(`${editionKey}/${lang}:${meta.filename}`);
      } else {
        missingPdfs.push(`${editionKey}/${lang}:${meta.filename}`);
      }
    }
  }
  if (missingPdfs.length > 0) {
    throw new Error(`Missing manifest PDF(s) in dist/assets/docs/: ${missingPdfs.join(", ")}`);
  }

  console.log(
    JSON.stringify(
      {
        status: "ok",
        distDir: DIST_DIR,
        rewrittenFiles: REWRITE_TARGETS.map((f) => `dist/${f}`),
        mediaStatus,
        brochureStatus: brochurePresent ? "present" : "missing_notice_active",
        dossierStatus: {
          verifiedCount: verifiedPdfs.length,
          missingCount: 0
        }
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
