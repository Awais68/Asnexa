#!/usr/bin/env node
/**
 * Phase 7 indexability audit. Read-only; run against a production build.
 *
 *   npm run build && npm run start -- --port 49153
 *   node scripts/audit/phase7-indexability.mjs http://127.0.0.1:49153 /tmp/phase7-indexability.json
 *
 * Covers the Phase 7 checklist that the rendered-HTML crawl
 * (scripts/audit/seo-crawl.mjs) does not: sitemap coverage against the real
 * build's route inventory, the legacy redirect matrix, robots rules per
 * user-agent, noindex <-> sitemap consistency, the internal-link graph with
 * inbound counts, and the /projects + /insights publishing checks.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { JSDOM } from "jsdom";

const base = (process.argv[2] || "http://127.0.0.1:49153").replace(/\/+$/, "");
const output = process.argv[3] || "/tmp/phase7-indexability.json";
const BOTS = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot"];

/** Pages that must stay out of the sitemap and send noindex. */
const NOINDEX_PAGES = ["/privacy", "/terms", "/design-system", "/admin/login"];
/** Routes that exist but are deliberately never listed (assets, error, admin). */
const UNLISTED_ALLOWLIST = new Set([
  "/_not-found",
  "/_global-error",
  "/admin",
  "/admin/blog",
  "/admin/blog/new",
  "/admin/experience",
  "/admin/leads",
  "/admin/login",
  "/admin/messages",
  "/admin/projects",
  "/admin/projects/new",
  "/admin/services",
  "/admin/skills",
  "/design-system",
  "/privacy",
  "/terms",
  "/apple-icon.png",
  "/favicon.ico",
  "/icon.png",
  "/opengraph-image",
]);
/** Every sitemap URL that is not prerendered must be one of these (dynamic). */
const DYNAMIC_LISTED = new Set(["/projects"]);

/** Legacy URL -> expected destination, from next.config.ts and the data files. */
const REDIRECTS = [
  ["/service/enterprise-ai", "/services/enterprise-ai"],
  ["/company/about", "/about"],
  ["/company/process", "/#about"],
  ["/skills", "/platform/stack"],
  ["/case-studies", "/projects?filter=case-studies"],
  ["/projects/personal-portfolio", "/about"],
  ["/projects/nora-fatehi-movie-booking", "/projects/movie-ticket-booking"],
  ["/projects/e-commerce-dashboard", "/projects/one-sight-analytics-dashboard"],
  ["/projects/blue-sea-chat-app", "/projects/blue-sea-chat-app-2"],
  ["/projects/al-quran-institute-online", "/projects/al-quran-learning-platform"],
  ["/projects/task-planner-app", "/projects/task-automation-engine"],
  ["/projects/campaign-optimization-tool", "/projects/gtm100-campaign-manager"],
  ["/projects/e-commerce-marketplace", "/projects/ecommerce-marketplace"],
  ["/services/voice-ai-agents", "/services/ai-voice-agents"],
  ["/services/rag-chatbot-development", "/services/rag-chatbots"],
  ["/industries/financial-services", "/industries/finance"],
  ["/industries/transportation-logistics", "/industries/transportation"],
  ["/industries/retail-ecommerce", "/industries/retail"],
];

const failures = [];
const warnings = [];
const notes = [];
const fail = (message) => failures.push(message);
const warn = (message) => warnings.push(message);
const note = (message) => notes.push(message);

async function get(path, { bot = "AsNexa-Phase7/1.0", follow = false } = {}) {
  const url = path.startsWith("http") ? path : `${base}${path}`;
  const response = await fetch(url, {
    redirect: follow ? "follow" : "manual",
    headers: { "User-Agent": bot },
    signal: AbortSignal.timeout(30000),
  });
  return {
    status: response.status,
    location: response.headers.get("location"),
    type: response.headers.get("content-type") || "",
    xRobots: response.headers.get("x-robots-tag") || "",
    body: await response.text(),
  };
}

/** Google-style robots matching for the directives this site actually emits. */
function canFetch(robotsBody, bot, path) {
  const groups = [];
  let group;
  for (const line of robotsBody.split(/\r?\n/)) {
    const match = line.replace(/#.*/, "").trim().match(/^([^:]+):\s*(.*)$/);
    if (!match) continue;
    const [, rawKey, value] = match;
    const key = rawKey.toLowerCase();
    if (key === "user-agent") {
      if (!group || group.rules.length) {
        group = { agents: [], rules: [] };
        groups.push(group);
      }
      group.agents.push(value.toLowerCase());
    } else if (group && (key === "allow" || key === "disallow") && value) {
      group.rules.push({ key, value });
    }
  }
  const specificity = (g) =>
    Math.max(-1, ...g.agents.map((a) => (a === "*" ? 0 : bot.toLowerCase().startsWith(a) ? a.length : -1)));
  const best = Math.max(-1, ...groups.map(specificity));
  const matches = groups
    .filter((g) => specificity(g) === best)
    .flatMap((g) => g.rules)
    .filter((r) => {
      const end = r.value.endsWith("$");
      const pattern = (end ? r.value.slice(0, -1) : r.value)
        .split("*")
        .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join(".*");
      return new RegExp(`^${pattern}${end ? "$" : ""}`).test(path);
    })
    .sort((a, b) => b.value.length - a.value.length || (a.key === "allow" ? -1 : 1));
  return !matches.length || matches[0].key === "allow";
}

const robots = await get("/robots.txt");
if (robots.status !== 200 || !robots.type.includes("text/plain")) fail(`robots.txt: HTTP ${robots.status}`);

const sitemap = await get("/sitemap.xml");
if (sitemap.status !== 200) fail(`sitemap.xml: HTTP ${sitemap.status}`);
const xml = new JSDOM(sitemap.body, { contentType: "text/xml" });
const locs = [...xml.window.document.querySelectorAll("loc")].map((n) => n.textContent.trim());
xml.window.close();
const sitemapPaths = locs.map((u) => new URL(u).pathname);
const listed = new Set(sitemapPaths);
const origin = new URL(locs[0] || base).origin;

// ── robots.txt ───────────────────────────────────────────────────────────────
if (!robots.body.includes(`${origin}/sitemap.xml`)) fail("robots.txt: sitemap not declared on the canonical origin");
if (/^\s*disallow:\s*\/\s*$/im.test(robots.body)) fail("robots.txt: site-wide Disallow present with indexing enabled");
for (const path of ["/admin", "/admin/login", "/api/contact", "/api/admin/projects"]) {
  for (const bot of BOTS) {
    if (canFetch(robots.body, bot, path)) fail(`robots.txt: ${bot} may fetch ${path}`);
  }
}
for (const bot of BOTS) {
  for (const path of sitemapPaths) {
    if (!canFetch(robots.body, bot, path)) fail(`robots.txt: ${bot} is blocked from ${path}`);
  }
}
note(`robots.txt: ${BOTS.length} agents checked against ${sitemapPaths.length} listed paths`);

// ── sitemap integrity ────────────────────────────────────────────────────────
if (new Set(locs).size !== locs.length) fail("sitemap.xml: duplicate URLs");
for (const url of locs) {
  if (url !== origin && !url.startsWith(`${origin}/`)) fail(`sitemap.xml: non-canonical origin ${url}`);
  if (/[?#]/.test(url)) fail(`sitemap.xml: query or fragment in ${url}`);
}

// ── sitemap coverage vs the build's real route inventory ─────────────────────
const prerenderFile = ".next/prerender-manifest.json";
let prerendered = [];
if (existsSync(prerenderFile)) {
  prerendered = Object.keys(JSON.parse(readFileSync(prerenderFile, "utf8")).routes).filter(
    (r) => !r.startsWith("/api") && !r.startsWith("/admin")
  );
} else {
  fail("route inventory: .next/prerender-manifest.json missing (run npm run build first)");
}
const htmlRoutes = prerendered.filter(
  (r) => !["/robots.txt", "/sitemap.xml", "/apple-icon.png", "/favicon.ico", "/icon.png", "/opengraph-image"].includes(r)
);
const unlisted = htmlRoutes.filter((r) => !listed.has(r) && !UNLISTED_ALLOWLIST.has(r));
// An unlisted route is only acceptable if it is an alias that redirects to its
// canonical URL; anything else that renders is a coverage gap.
const aliases = [];
for (const route of unlisted) {
  const r = await get(route);
  if (r.status >= 300 && r.status < 400 && r.location) aliases.push({ route, status: r.status, location: r.location });
  else fail(`sitemap coverage: ${route} renders (HTTP ${r.status}) but is not listed`);
}
for (const alias of aliases) note(`sitemap alias: ${alias.route} -> ${alias.status} ${alias.location} (deliberately unlisted)`);
const listedNotPrerendered = [...listed].filter((p) => !htmlRoutes.includes(p) && !DYNAMIC_LISTED.has(p));
for (const route of listedNotPrerendered) fail(`sitemap coverage: ${route} listed but not produced by the build`);
note(
  `sitemap coverage: ${locs.length} listed URLs, ${htmlRoutes.length} prerendered HTML routes, ` +
    `${aliases.length} alias redirects unlisted, ${listedNotPrerendered.length} listed but not built`
);

// ── every listed URL: status, canonical, indexability ────────────────────────
const rows = [];
for (const path of sitemapPaths) {
  const r = await get(path);
  const dom = new JSDOM(r.body);
  const doc = dom.window.document;
  const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute("href") || "";
  const robotsMeta = [...doc.querySelectorAll('meta[name="robots"],meta[name="googlebot"]')]
    .map((n) => n.content)
    .join(",");
  const directive = `${robotsMeta},${r.xRobots}`;
  if (r.status !== 200) fail(`${path}: HTTP ${r.status}`);
  if (!r.type.includes("text/html")) fail(`${path}: content-type ${r.type}`);
  if (/noindex|none/i.test(directive)) fail(`${path}: sends a noindex directive`);
  if (new URL(canonical, base).pathname !== path) fail(`${path}: canonical is ${canonical}`);
  if (r.location) fail(`${path}: redirects to ${r.location} (listed URLs must be direct 200s)`);
  rows.push({ path, status: r.status, canonical, body: r.body });
  dom.window.close();
}

// ── noindex pages: directive present and absent from the sitemap ─────────────
const noindex = [];
for (const path of NOINDEX_PAGES) {
  const r = await get(path);
  const dom = new JSDOM(r.body);
  const directive =
    [...dom.window.document.querySelectorAll('meta[name="robots"]')].map((n) => n.content).join(",") + r.xRobots;
  const ok = r.status === 200 && /noindex/i.test(directive);
  if (!ok) fail(`${path}: expected 200 + noindex, got HTTP ${r.status} / "${directive}"`);
  if (listed.has(path)) fail(`${path}: noindex page is listed in the sitemap`);
  noindex.push({ path, status: r.status, directive });
  dom.window.close();
}
const unknown = await get("/this-page-does-not-exist-phase7");
if (unknown.status !== 404) fail(`unknown route: expected 404, got ${unknown.status}`);
if (!/noindex/i.test(new JSDOM(unknown.body).window.document.querySelector('meta[name="robots"]')?.content || "")) {
  fail("unknown route: 404 page does not send noindex");
}

// ── redirect matrix ──────────────────────────────────────────────────────────
const redirects = [];
for (const [from, to] of REDIRECTS) {
  const r = await get(from);
  const expectedPath = new URL(to, origin).pathname;
  const landed = r.location ? new URL(r.location, base).pathname : null;
  const permanent = r.status === 301 || r.status === 308;
  if (!permanent) fail(`redirect: ${from} returned HTTP ${r.status} (${r.location})`);
  else if (landed !== expectedPath) fail(`redirect: ${from} -> ${r.location}, expected ${to}`);
  if (listed.has(from)) fail(`redirect: ${from} is also listed in the sitemap`);
  let hops = 0;
  let cursor = from;
  while (hops < 5) {
    const step = await get(cursor);
    if (step.status < 300 || step.status >= 400) break;
    cursor = step.location.startsWith("http") ? new URL(step.location, base).pathname + new URL(step.location, base).search : step.location;
    hops += 1;
  }
  if (hops > 1) fail(`redirect: ${from} needs ${hops} hops`);
  redirects.push({ from, to, status: r.status, hops });
}
// Canonical-form redirects: a trailing slash must not be a second indexable URL.
for (const path of ["/about/", "/projects/", "/insights/"]) {
  const r = await get(path);
  if (r.status !== 308 && r.status !== 301) fail(`trailing slash: ${path} returned HTTP ${r.status}`);
}
note(`redirects: ${REDIRECTS.length} legacy paths checked, ${redirects.filter((r) => r.status === 301).length} 301 / ${redirects.filter((r) => r.status === 308).length} 308`);

// ── internal-link graph ──────────────────────────────────────────────────────
const linksByPath = new Map();
const targets = new Set();
for (const row of rows) {
  const dom = new JSDOM(row.body);
  const hrefs = [...dom.window.document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href"));
  const local = new Set();
  for (const href of hrefs) {
    if (/^(https?:)?\/\//.test(href)) {
      const u = new URL(href, origin);
      if (u.origin === origin) local.add(u.pathname);
    } else if (href.startsWith("/") && !href.startsWith("/_next/") && !href.startsWith("//")) {
      local.add(href.split("#")[0].split("?")[0] || "/");
    }
  }
  linksByPath.set(row.path, local);
  for (const l of local) targets.add(l);
  dom.window.close();
}
const inbound = new Map([...listed].map((p) => [p, []]));
for (const [from, hrefs] of linksByPath) {
  for (const href of hrefs) if (inbound.has(href)) inbound.get(href).push(from);
}
for (const [path, froms] of inbound) {
  if (!froms.length) fail(`orphan: ${path} has no inbound internal link`);
  else if (froms.length < 3) warn(`weak linking: ${path} has ${froms.length} inbound link(s): ${froms.join(", ")}`);
}
const reachable = new Set(["/"]);
let changed = true;
while (changed) {
  changed = false;
  for (const [path, hrefs] of linksByPath) {
    if (!reachable.has(path)) continue;
    for (const href of hrefs) if (!reachable.has(href)) { reachable.add(href); changed = true; }
  }
}
for (const path of listed) if (!reachable.has(path)) fail(`unreachable from the home page: ${path}`);

const linkTargets = [];
for (const target of targets) {
  const r = await get(target);
  const permanent = r.status >= 300 && r.status < 400;
  if (r.status >= 400) fail(`internal link: ${target} -> HTTP ${r.status}`);
  if (permanent) warn(`internal link: ${target} -> ${r.status} ${r.location} (link should point at the final URL)`);
  linkTargets.push({ target, status: r.status, location: r.location });
}
note(`internal links: ${targets.size} distinct targets, ${[...inbound.values()].filter((v) => v.length).length} listed pages with inbound links`);

// ── /projects: counts the page states must agree with each other ─────────────
const projectsHtml = rows.find((r) => r.path === "/projects")?.body || "";
const projectsText = new JSDOM(projectsHtml).window.document.body.textContent.replace(/\s+/g, " ");
const shipped = Number(projectsText.match(/Projects shipped\s*(\d+)/)?.[1]);
const gridAll = Number(projectsText.match(/All\s*(\d+)/)?.[1]);
const showing = projectsText.match(/Showing\s*(\d+)\s*of\s*(\d+)/);
const projectLinks = new Set(
  [...new JSDOM(projectsHtml).window.document.querySelectorAll('a[href^="/projects/"]')].map((a) =>
    new URL(a.getAttribute("href"), origin).pathname
  )
);
const listedProjects = [...listed].filter((p) => p.startsWith("/projects/"));
if (!(shipped && gridAll && shipped === gridAll)) {
  fail(`/projects: hero says ${shipped} projects, the grid says ${gridAll}`);
}
if (showing && Number(showing[2]) !== gridAll) fail(`/projects: "Showing ${showing[1]} of ${showing[2]}" vs grid ${gridAll}`);
for (const path of listedProjects) {
  if (!projectLinks.has(path)) fail(`/projects: listed project ${path} is not linked from /projects`);
}
for (const path of projectLinks) {
  if (!listed.has(path)) fail(`/projects: links to ${path}, which is not in the sitemap`);
}
const cardsWithoutUrl = gridAll && showing ? Number(showing[2]) - projectLinks.size : 0;
if (cardsWithoutUrl > 0) {
  warn(`/projects: ${cardsWithoutUrl} of ${gridAll} cards have no detail URL (backend-only entries)`);
}
note(`/projects: ${projectLinks.size} project links, ${listedProjects.length} listed project URLs, hero/grid ${shipped}/${gridAll}`);

// ── /insights: published-state claims must match the routes that exist ──────
const insightsHtml = rows.find((r) => r.path === "/insights")?.body || "";
const insightsDoc = new JSDOM(insightsHtml).window.document;
const insightsText = insightsDoc.body.textContent.replace(/\s+/g, " ");
const guideLinks = new Set(
  [...insightsDoc.querySelectorAll('a[href^="/insights/"]')].map((a) => new URL(a.getAttribute("href"), origin).pathname)
);
const listedGuides = [...listed].filter((p) => p.startsWith("/insights/"));
for (const path of listedGuides) {
  if (!guideLinks.has(path)) fail(`/insights: listed guide ${path} is not linked from /insights`);
}
for (const path of guideLinks) {
  if (!listed.has(path)) fail(`/insights: links to ${path}, which is not in the sitemap`);
}
/** The stat strip prints the value before the label; the hero prints label first. */
const publishedClaim = Number(insightsText.match(/(\d+)\s*Published so far/)?.[1]);
if (publishedClaim !== guideLinks.size) {
  fail(`/insights: claims ${publishedClaim} published, but links to ${guideLinks.size} article routes`);
}
const staleClaims = [
  [/Nothing Here Is Published Yet/i, "standing-note heading says nothing is published"],
  [/all in draft/i, "nav hint says every piece is in draft"],
  [/The article routes do not exist yet/i, "stat note says the article routes do not exist"],
  [/none of the cards below is a link/i, "note says no card links anywhere"],
];
for (const [pattern, message] of staleClaims) {
  const inPage = pattern.test(insightsText);
  const inChrome = pattern.test(new JSDOM(rows.find((r) => r.path === "/")?.body || "").window.document.body.textContent);
  if (inPage || inChrome) fail(`/insights: ${message}`);
}
const articleCards = insightsDoc.querySelectorAll("article").length;
const chipArticles = Number(insightsText.match(/(\d+)\s*Articles/)?.[1]);
if (chipArticles && chipArticles !== articleCards) {
  fail(`/insights: hero chip says ${chipArticles} articles, the page renders ${articleCards} cards`);
}
const guides = [];
for (const path of listedGuides) {
  const row = rows.find((r) => r.path === path);
  const doc = new JSDOM(row.body).window.document;
  if (!doc.querySelector("main")) fail(`${path}: no <main> landmark`);
  const froms = inbound.get(path) || [];
  if (froms.length < 1) fail(`${path}: no inbound link`);
  guides.push({ path, inbound: froms });
}
note(
  `/insights: ${guideLinks.size} linked guides, ${articleCards} article cards, ` +
    `published claim ${publishedClaim}, inbound ${guides.map((g) => g.path.split("/").pop() + "=" + g.inbound.length).join(", ")}`
);

// ── structured data on the pages this phase owns ─────────────────────────────
const structuredDataPages = ["/", "/projects", "/insights", ...listedGuides];
for (const path of structuredDataPages) {
  const row = rows.find((r) => r.path === path);
  if (!row) continue;
  const doc = new JSDOM(row.body).window.document;
  const types = [];
  let invalid = false;
  for (const script of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      (function walk(value) {
        if (!value || typeof value !== "object") return;
        if (value["@type"]) types.push(value["@type"]);
        Object.values(value).forEach((v) => (Array.isArray(v) ? v.forEach(walk) : walk(v)));
      })(JSON.parse(script.textContent));
    } catch {
      invalid = true;
    }
  }
  if (invalid) fail(`${path}: unparseable JSON-LD`);
  if (!types.includes("Organization") || !types.includes("WebSite")) fail(`${path}: missing Organization/WebSite JSON-LD`);
  if (path.startsWith("/services/") && !types.includes("Service")) fail(`${path}: missing Service JSON-LD`);
  if (path.startsWith("/insights/") && !types.includes("Article")) fail(`${path}: missing Article JSON-LD`);
  if (path === "/insights" && !types.includes("FAQPage")) fail(`${path}: missing FAQPage JSON-LD`);
  if (path === "/projects" && !types.includes("CollectionPage")) fail(`${path}: missing CollectionPage JSON-LD`);
}
note(`structured data: checked ${structuredDataPages.length} pages`);

const report = {
  base,
  at: new Date().toISOString(),
  counts: {
    sitemapUrls: locs.length,
    prerenderedHtmlRoutes: htmlRoutes.length,
    internalTargets: targets.size,
    redirects: redirects.length,
    noindexPages: noindex.length,
  },
  robots: robots.body,
  redirects,
  noindex,
  orphanFree: [...inbound.entries()].filter(([, v]) => v.length === 0).map(([p]) => p),
  weakInbound: [...inbound.entries()]
    .filter(([, v]) => v.length > 0 && v.length < 3)
    .map(([path, from]) => ({ path, inbound: from.length, from })),
  projects: { shipped, gridAll, showing: showing?.[0], linked: projectLinks.size, listed: listedProjects.length },
  insights: { publishedClaim, linkedGuides: [...guideLinks], listedGuides, articleCards },
  failures,
  warnings,
  notes,
};
writeFileSync(output, JSON.stringify(report, null, 2));
console.log(JSON.stringify({ output, counts: report.counts, failures, warnings, notes }, null, 2));
process.exitCode = failures.length ? 1 : 0;
