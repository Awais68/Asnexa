/** Read-only rendered-HTML audit. node scripts/audit/seo-crawl.mjs BASE OUTPUT */
import { JSDOM } from 'jsdom';
import { writeFileSync } from 'node:fs';

const base = process.argv[2] || 'http://localhost:49153';
const output = process.argv[3] || '/tmp/asnexa-seo.json';
const bots = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot'];
async function get(path, bot = 'AsNexa-Audit/1.0') {
  const response = await fetch(new URL(path, base), { redirect: 'manual', headers: { 'User-Agent': bot }, signal: AbortSignal.timeout(30000) });
  return { status: response.status, headers: Object.fromEntries(response.headers), body: await response.text() };
}
const sitemap = await get('/sitemap.xml');
const xml = new JSDOM(sitemap.body, { contentType: 'text/xml' });
const urls = [...xml.window.document.querySelectorAll('loc')].map(n => n.textContent);
xml.window.close();
const robots = await get('/robots.txt');
// Match the most specific user-agent group and longest path rule; an Allow
// wins a tie. Supports the wildcard/end anchors used by deployed robots files.
function canFetch(bot, path) {
  const groups = [];
  let group;
  for (const line of robots.body.split(/\r?\n/)) {
    const match = line.replace(/#.*/, '').trim().match(/^([^:]+):\s*(.*)$/);
    if (!match) continue;
    const [, rawKey, value] = match, key = rawKey.toLowerCase();
    if (key === 'user-agent') {
      if (!group || group.rules.length) { group = { agents: [], rules: [] }; groups.push(group); }
      group.agents.push(value.toLowerCase());
    } else if (group && ['allow','disallow'].includes(key) && value) group.rules.push({ key, value });
  }
  const specificity = g => Math.max(-1, ...g.agents.map(a => a === '*' ? 0 : bot.toLowerCase().startsWith(a) ? a.length : -1));
  const best = Math.max(-1, ...groups.map(specificity));
  const matches = groups.filter(g => specificity(g) === best).flatMap(g => g.rules).filter(r => {
    const end = r.value.endsWith('$');
    const pattern = (end ? r.value.slice(0,-1) : r.value).split('*').map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*');
    return new RegExp(`^${pattern}${end ? '$' : ''}`).test(path);
  }).sort((a,b) => b.value.length - a.value.length || (a.key === 'allow' ? -1 : 1));
  return !matches.length || matches[0].key === 'allow';
}
const rows = [];
const failures = [];
const check = (ok, message) => { if (!ok) failures.push(message); };
check(sitemap.status === 200 && urls.length > 0, 'Sitemap response');
check(new Set(urls).size === urls.length, 'Duplicate sitemap URLs');
check(robots.status === 200 && robots.body.includes(`${new URL(urls[0]).origin}/sitemap.xml`), 'Robots sitemap declaration');
for (const bot of bots) for (const url of urls) check(canFetch(bot, new URL(url).pathname), `${bot}: robots blocks ${url}`);
for (const url of urls) {
  const path = new URL(url).pathname;
  const r = await get(path);
  const dom = new JSDOM(r.body);
  const d = dom.window.document;
  const text = selector => d.querySelector(selector)?.textContent.trim() || '';
  const meta = name => d.querySelector(`meta[name="${name}"],meta[property="${name}"]`)?.content || '';
  const canonical = d.querySelector('link[rel="canonical"]')?.href || '';
  const title = text('title'), description = meta('description'), h1 = text('h1');
  check(r.status === 200 && r.headers['content-type']?.includes('text/html'), `${path}: HTML 200`);
  for (const selector of ['title', 'h1', 'meta[name="description"]', 'link[rel="canonical"]']) check(d.querySelectorAll(selector).length === 1, `${path}: one ${selector}`);
  check(title && description && h1, `${path}: empty metadata/heading`);
  check(canonical.replace(/\/$/, '') === url.replace(/\/$/, ''), `${path}: canonical`);
  check(!/noindex|none/i.test(meta('robots') + meta('googlebot') + (r.headers['x-robots-tag'] || '')), `${path}: noindex`);
  const social = Object.fromEntries(['og:title','og:description','og:url','og:image','og:type','twitter:card','twitter:title','twitter:description','twitter:image'].map(k => [k, meta(k)]));
  for (const [key, value] of Object.entries(social)) check(value, `${path}: missing ${key}`);
  check(social['og:url'].replace(/\/$/, '') === canonical.replace(/\/$/, ''), `${path}: og:url`);
  const nodes = [];
  function walk(value) {
    if (!value || typeof value !== 'object') return;
    if (value['@type']) nodes.push(value);
    Object.values(value).forEach(v => Array.isArray(v) ? v.forEach(walk) : walk(v));
  }
  for (const script of d.querySelectorAll('script[type="application/ld+json"]')) {
    try { walk(JSON.parse(script.textContent)); } catch { check(false, `${path}: invalid JSON-LD`); }
  }
  const types = [...new Set(nodes.map(n => n['@type']))];
  check(types.includes('Organization') && types.includes('WebSite'), `${path}: site entities`);
  if (path.startsWith('/services/')) check(types.includes('Service'), `${path}: missing Service`);
  if (path === '/' || path === '/about') check(types.includes('Person'), `${path}: missing Person`);
  for (const n of nodes) {
    if (n['@type'] === 'Organization') {
      check(n.name === 'AsNexa Technologies' && n['@id']?.endsWith('/#organization'), `${path}: Organization identity`);
      if (n.sameAs) check(['https://www.linkedin.com/company/asnexa-technologies', 'https://medium.com/@asnexatechnologies'].every(url => n.sameAs.includes(url)), `${path}: Organization sameAs`);
    }
    // Nested OfferCatalog entries may describe a service without repeating its provider.
    if (n['@type'] === 'Service') check(n.name && (!n['@id'] || (n.description && n.provider?.['@id']?.endsWith('/#organization'))), `${path}: Service fields`);
    // Google permits the last breadcrumb to omit item (the current URL).
    if (n['@type'] === 'BreadcrumbList') check(n.itemListElement?.every((item, i, list) => item.position === i + 1 && item.name && (/^https:\/\//.test(item.item) || (i === list.length - 1 && !item.item))), `${path}: breadcrumbs`);
    if (n.dateCreated) check(/^\d{4}(-\d{2}-\d{2})?$/.test(n.dateCreated), `${path}: invalid dateCreated ${n.dateCreated}`);
  }
  const links = [...new Set([...d.querySelectorAll('a[href]')].map(a => new URL(a.getAttribute('href'), url)).filter(u => u.origin === new URL(url).origin).map(u => u.pathname))];
  const main = d.querySelector('main')?.cloneNode(true);
  main?.querySelectorAll('script,style,nav').forEach(n => n.remove());
  rows.push({ path, title, description, h1, canonical, social, types, links, words: main?.textContent.trim().split(/\s+/).length || 0 });
  dom.window.close();
}
for (const key of ['title','description','h1']) {
  const seen = new Map();
  for (const row of rows) { check(!seen.has(row[key]), `${row.path}: duplicate ${key} with ${seen.get(row[key])}`); seen.set(row[key], row.path); }
}
const reachable = new Set(['/']);
let changed = true;
while (changed) { changed = false; for (const row of rows) if (reachable.has(row.path)) for (const link of row.links) if (!reachable.has(link)) { reachable.add(link); changed = true; } }
for (const row of rows) check(reachable.has(row.path), `${row.path}: unreachable from home`);
const internalChecks = [];
for (const path of ['/privacy', '/terms', '/design-system', '/admin/login']) {
  const r = await get(path);
  const dom = new JSDOM(r.body);
  const directives = [...dom.window.document.querySelectorAll('meta[name="robots"]')].map(n => n.content).join(',') + (r.headers['x-robots-tag'] || '');
  check(r.status === 200 && /noindex|none/i.test(directives), `${path}: expected noindex`);
  internalChecks.push({ path, status: r.status, directives });
  dom.window.close();
}
const known = new Set(rows.map(r => r.path));
for (const path of new Set(rows.flatMap(r => r.links).filter(p => !known.has(p) && !p.startsWith('/api/') && !p.startsWith('/_next/') && !/\.[a-z0-9]+$/i.test(p)))) {
  const r = await get(path);
  internalChecks.push({ path, status: r.status, location: r.headers.location });
  check(r.status < 400, `${path}: broken internal link (${r.status})`);
}
const socialImages = [];
for (const url of new Set(rows.flatMap(r => [r.social['og:image'], r.social['twitter:image']]).filter(Boolean))) {
  const u = new URL(url);
  const target = u.origin === new URL(urls[0]).origin ? new URL(u.pathname + u.search, base) : u;
  const r = await fetch(target, { method: 'HEAD', signal: AbortSignal.timeout(30000) });
  socialImages.push({ url, status: r.status, type: r.headers.get('content-type') });
  check(r.ok && r.headers.get('content-type')?.startsWith('image/'), `${url}: invalid social image`);
}
const crawlerResponses = [];
for (const bot of bots) for (const path of ['/', '/services/rag-chatbots', '/projects/ksor-knowledge-system-of-record', '/insights/enterprise-rag-implementation-guide', '/api/admin/chat-logs', '/api/admin/projects']) {
  const r = await get(path, bot);
  crawlerResponses.push({ bot, path, status: r.status, security: Object.fromEntries(Object.entries(r.headers).filter(([k]) => /^(x-frame-options|x-content-type-options|content-security-policy|strict-transport-security)/.test(k))) });
  const notConfigured = ['{"error":"Not configured."}', '{"error":"Admin API is not configured in this environment."}'].includes(r.body);
  check(path.startsWith('/api/') ? ([401,403].includes(r.status) || (r.status === 503 && notConfigured)) : r.status === 200 && /<h1[ >]/.test(r.body), `${bot} ${path}: unexpected response ${r.status}`);
}
const robotsAccess = Object.fromEntries(bots.map(bot => [bot, Object.fromEntries(['/', '/admin', '/api/admin/chat-logs', '/_next/static/example.js'].map(path => [path, canFetch(bot, path)]))]));
writeFileSync(output, JSON.stringify({ base, at: new Date().toISOString(), robots: robots.body, robotsAccess, sitemapCount: urls.length, rows, internalChecks, socialImages, crawlerResponses, failures }, null, 2));
console.log(JSON.stringify({ output, pages: rows.length, failures }, null, 2));
process.exitCode = failures.length ? 1 : 0;
