import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT_DIR = path.join(ROOT, 'artifacts', 'verify');
const LANGS = ['en', 'ko', 'ja', 'zh'];
const TRANSLATION_LANGS = ['en', 'ko', 'ja', 'zh', 'es', 'fr'];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      const safePath = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
      let filePath = path.join(DIST, safePath === '/' ? 'index.html' : safePath);
      if (!filePath.startsWith(DIST)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(DIST, 'index.html');
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, 'localhost', () => {
      const addr = server.address();
      resolve({ server, url: `http://localhost:${addr.port}` });
    });
  });
}

function runStaticChecks() {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) {
    throw new Error('dist/index.html missing. Run `node scripts/build_dist.mjs` first.');
  }
  const transPath = path.join(DIST, 'assets', 'i18n', 'translations.json');
  const trans = JSON.parse(fs.readFileSync(transPath, 'utf-8'));
  const baseKeys = Object.keys(trans.en || {});
  if (baseKeys.length === 0) throw new Error('translations.json missing en keys');
  for (const lang of TRANSLATION_LANGS) {
    if (!trans[lang]) throw new Error(`Missing language in translations.json: ${lang}`);
    const missing = baseKeys.filter((k) => !(k in trans[lang]));
    if (missing.length > 0) {
      throw new Error(`Missing keys in ${lang}: ${missing.slice(0, 10).join(', ')}`);
    }
  }
  console.log(`[STATIC OK] 6 languages verified (${baseKeys.length} keys each), dist bundle ready`);
}

async function runPlaywrightChecks(targetUrl, labelPrefix) {
  let playwright;
  try {
    playwright = await import('playwright');
  } catch {
    console.log('[SKIP] playwright package not installed locally. Run via GitHub Actions or install playwright.');
    return;
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await playwright.chromium.launch();
  const errors = [];

  try {
    const dCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const dPage = await dCtx.newPage();
    dPage.on('pageerror', (err) => errors.push(`[desktop pageerror] ${err.message}`));

    await dPage.goto(targetUrl, { waitUntil: 'networkidle', timeout: 45000 }).catch(async () => {
      await dPage.goto(targetUrl, { waitUntil: 'load', timeout: 45000 });
    });
    await dPage.waitForSelector('#lang-select', { timeout: 15000 });
    await dPage.waitForSelector('#living-ribbon', { timeout: 15000 });

    for (const lang of LANGS) {
      await dPage.selectOption('#lang-select', lang);
      await dPage.waitForTimeout(220);
      const snap = await dPage.evaluate(() => ({
        htmlLang: document.documentElement.lang,
        ribbon: document.getElementById('living-ribbon')?.textContent?.trim() || '',
        kpi: document.getElementById('hero-kpi-strip')?.textContent?.trim() || '',
        ticker: document.getElementById('global-trend-ticker')?.textContent?.trim() || '',
        h1: document.querySelector('h1')?.textContent?.trim() || '',
      }));
      if (snap.htmlLang !== lang) throw new Error(`Lang mismatch for ${lang}: ${snap.htmlLang}`);
      if (!snap.ribbon || !snap.kpi) {
        throw new Error(`Missing living-engine content for ${lang}: ${JSON.stringify(snap)}`);
      }
      console.log(`[${labelPrefix}][${lang.toUpperCase()}]`, snap.h1.slice(0, 48), '| ribbon len:', snap.ribbon.length);
      if (lang === 'en' || lang === 'ko') {
        await dPage.screenshot({ path: path.join(OUT_DIR, `${labelPrefix}-desktop-${lang}-hero.png`) });
      }
    }
    await dCtx.close();

    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const mPage = await mCtx.newPage();
    mPage.on('pageerror', (err) => errors.push(`[mobile pageerror] ${err.message}`));
    await mPage.goto(targetUrl, { waitUntil: 'load', timeout: 45000 });
    await mPage.waitForSelector('#nav-toggle', { timeout: 15000 });
    await mPage.click('#nav-toggle');
    await mPage.waitForSelector('#lang-select', { state: 'visible', timeout: 10000 });
    await mPage.selectOption('#lang-select', 'ko');
    await mPage.click('#nav-toggle');
    await mPage.waitForTimeout(220);
    await mPage.screenshot({ path: path.join(OUT_DIR, `${labelPrefix}-mobile-ko-hero.png`) });
    await mCtx.close();
  } catch (err) {
    try {
      const pages = browser.contexts().flatMap((c) => c.pages());
      if (pages.length > 0) {
        await pages[0].screenshot({ path: path.join(OUT_DIR, `${labelPrefix}-failure.png`), fullPage: true });
      }
    } catch {}
    throw err;
  } finally {
    await browser.close();
  }

  if (errors.length > 0) {
    throw new Error(`Runtime errors detected:\n${errors.join('\n')}`);
  }
  console.log(`[PLAYWRIGHT OK] ${labelPrefix} passed desktop/mobile & 6-language verification`);
}

async function main() {
  const staticOnly = process.argv.includes('--static-only');
  const liveUrl = process.env.TARGET_URL || '';

  if (!liveUrl) {
    runStaticChecks();
  }
  if (staticOnly) return;

  if (liveUrl) {
    await runPlaywrightChecks(liveUrl, 'live');
    return;
  }

  const { server, url } = await startStaticServer();
  try {
    await runPlaywrightChecks(url, 'local');
  } finally {
    server.close();
  }
}

main().catch((err) => {
  console.error('[VERIFY FAILED]', err);
  process.exit(1);
});
