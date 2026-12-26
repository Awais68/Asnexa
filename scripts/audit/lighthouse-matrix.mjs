/** LH_TOOLS=/path/to/node_modules node scripts/audit/lighthouse-matrix.mjs BASE OUTPUT */
import { pathToFileURL } from 'node:url';
import { mkdirSync, writeFileSync } from 'node:fs';
const root = process.env.LH_TOOLS;
if (!root) throw new Error('Set LH_TOOLS to the node_modules directory containing lighthouse and chrome-launcher');
const { default: lighthouse } = await import(pathToFileURL(`${root}/lighthouse/core/index.js`));
const { default: desktopConfig } = await import(pathToFileURL(`${root}/lighthouse/core/config/desktop-config.js`));
const chromeLauncher = await import(pathToFileURL(`${root}/chrome-launcher/dist/index.js`));
const base = process.argv[2] || 'http://localhost:49153';
const output = process.argv[3] || '/tmp/asnexa-lighthouse';
// LH_ROUTES='home=/,projects=/projects' overrides the default page list so a
// phase can measure the routes it owns without changing the shared defaults.
const routes = process.env.LH_ROUTES
  ? process.env.LH_ROUTES.split(',').map((pair) => {
      const name = pair.split('=')[0].trim();
      const path = pair.slice(pair.indexOf('=') + 1).trim();
      return [name, path];
    })
  : [['home', '/'], ['contact', '/contact'], ['service', '/services/enterprise-ai'], ['project', '/projects/ksor-knowledge-system-of-record']];
mkdirSync(output, { recursive: true });
const rows = [];
const chrome = await chromeLauncher.launch({ chromePath: '/usr/bin/google-chrome', chromeFlags: ['--headless', '--no-sandbox', '--disable-dev-shm-usage'] });
try {
  for (let run = 1; run <= 3; run++) for (const [name, path] of routes) for (const device of ['mobile','desktop']) {
    const result = await lighthouse(`${base}${path}`, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance','accessibility','best-practices','seo'] }, device === 'desktop' ? desktopConfig : undefined);
    const lhr = result.lhr;
    writeFileSync(`${output}/${name}-${device}-${run}.json`, JSON.stringify(lhr));
    if (lhr.runtimeError) throw new Error(JSON.stringify(lhr.runtimeError));
    if (lhr.configSettings.formFactor !== device) throw new Error('Incorrect Lighthouse device profile');
    const row = { name, path, device, run, version: lhr.lighthouseVersion, userAgent: lhr.environment.hostUserAgent, score: lhr.categories.performance.score * 100, accessibility: lhr.categories.accessibility.score * 100, seo: lhr.categories.seo.score * 100, lcp: lhr.audits['largest-contentful-paint'].numericValue, cls: lhr.audits['cumulative-layout-shift'].numericValue, tbt: lhr.audits['total-blocking-time'].numericValue, bytes: lhr.audits['total-byte-weight'].numericValue };
    rows.push(row);
    writeFileSync(`${output}/summary.json`, JSON.stringify(rows, null, 2));
    console.log(JSON.stringify(row));
  }
} finally { await chrome.kill(); }
