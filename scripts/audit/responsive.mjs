/** LH_TOOLS=/path/to/node_modules node scripts/audit/responsive.mjs BASE OUTPUT */
import { pathToFileURL } from 'node:url';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const root = process.env.LH_TOOLS;
if (!root) throw new Error('Set LH_TOOLS to the node_modules directory containing puppeteer-core and axe-core');
const entry = JSON.parse(readFileSync(`${root}/puppeteer-core/package.json`, 'utf8')).main;
const { default: puppeteer } = await import(pathToFileURL(`${root}/puppeteer-core/${entry}`));
const base = process.argv[2] || 'http://localhost:49153';
const output = process.argv[3] || '/tmp/asnexa-responsive';
mkdirSync(output, { recursive: true });
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const rows = [];
try {
  for (const path of ['/', '/contact', '/about', '/services/enterprise-ai', '/services/rag-chatbots', '/projects/ksor-knowledge-system-of-record', '/projects/ai-recipe-generator', '/insights/enterprise-rag-implementation-guide']) for (const width of [320,375,768,1024,1440]) {
    const page = await browser.newPage();
    await page.setCacheEnabled(false);
    // Audit the page, not the timed consultation overlay. Its ordinary
    // dismissed-session flag prevents it masking the page from axe.
    await page.evaluateOnNewDocument(() => sessionStorage.setItem('consultation-popup-seen', '1'));
    await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const response = await page.goto(`${base}${path}`, { waitUntil: 'networkidle2', timeout: 45000 });
    await page.evaluate(async () => { await document.fonts.ready; window.scrollTo(0, document.body.scrollHeight); });
    await new Promise(r => setTimeout(r, 2000));
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise(r => setTimeout(r, 1500));
    await page.addScriptTag({ path: `${root}/axe-core/axe.min.js` });
    const result = await page.evaluate(async () => {
      const axe = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21aa','best-practice'] } });
      return { overflow: document.documentElement.scrollWidth > innerWidth + 1, h1s: document.querySelectorAll('h1').length, main: document.querySelectorAll('main').length, violations: axe.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })), incomplete: axe.incomplete.map(v => v.id) };
    });
    await page.keyboard.press('Tab');
    const firstFocus = await page.evaluate(() => ({ tag: document.activeElement?.tagName, text: document.activeElement?.textContent.trim().slice(0,80), href: document.activeElement?.getAttribute('href') }));
    if (path === '/' || width === 375 || width === 1440) await page.screenshot({ path: `${output}/${path.replace(/\//g,'_') || 'home'}-${width}.png` });
    const interactions = {};
    if (firstFocus.href === '#main') {
      await page.keyboard.press('Enter');
      interactions.skipLink = await page.evaluate(() => document.activeElement?.id === 'main');
    }
    const menu = await page.$('button[aria-label="Open menu"]');
    if (menu && await menu.isVisible()) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await new Promise(r => setTimeout(r, 500));
      await menu.focus();
      await page.keyboard.press('Enter');
      await new Promise(r => setTimeout(r, 300));
      interactions.menuOpened = await page.evaluate(() => Boolean(document.querySelector('button[aria-label="Close menu"][aria-expanded="true"]')));
      await page.keyboard.press('Escape');
      await new Promise(r => setTimeout(r, 400));
      interactions.menuClosed = await page.evaluate(() => !document.querySelector('button[aria-label="Close menu"][aria-expanded="true"]'));
    }
    const nextImage = await page.$('button[aria-label="Go to image 2"]');
    if (nextImage && await nextImage.isVisible()) {
      await nextImage.focus();
      await page.keyboard.press('Enter');
      await new Promise(r => setTimeout(r, 300));
      interactions.gallery = await page.evaluate(() => Boolean(document.querySelector('img[alt$="screenshot 2"]')));
    }
    rows.push({ path, width, status: response.status(), errors, firstFocus, interactions, ...result });
    writeFileSync(`${output}/results.json`, JSON.stringify(rows, null, 2));
    console.log(JSON.stringify({ path, width, overflow: result.overflow, errors, violations: result.violations.map(v=>v.id) }));
    await page.close();
  }
} finally { await browser.close(); }
process.exitCode = rows.some(r => r.status !== 200 || r.overflow || r.errors.length || r.violations.length || Object.values(r.interactions).includes(false)) ? 1 : 0;
