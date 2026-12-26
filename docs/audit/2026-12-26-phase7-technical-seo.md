# Phase 7 — Technical SEO: crawl, indexability and indexing state — 26 December 2026

Local implementation and verification. No deployment was made, and no URL, canonical or sitemap entry was added, removed or changed. The pre-existing uncommitted Phase 3/4 work in this tree was preserved. Production `https://asnexatech.com` was only probed read-only (robots, sitemap, status, headers) for comparison; it still runs commit `d78ba76` and does not contain this phase's fixes.

## Scope and method

- Production build (`npm run build`) served by `next start` at `http://127.0.0.1:49153`, the owner-approved local test environment (`docs/audit/phase-0-baseline.md`).
- Baseline crawl on the pre-fix build → fixes → fresh production build measured by the final crawl, the indexability audit and the Lighthouse matrix. Every "after" number below comes from that final build.
- Tools, all run from the repository:
  - `scripts/audit/seo-crawl.mjs` — rendered-HTML crawl of every sitemap URL (titles, descriptions, H1, canonicals, indexability, OG/Twitter, social images, JSON-LD, internal discovery, robots per user-agent, noindex pages, broken links).
  - `scripts/audit/phase7-indexability.mjs` — **new this phase.** Covers what the HTML crawl does not: sitemap coverage against the build's real route inventory (`.next/prerender-manifest.json`), the legacy redirect matrix, robots rules matched per bot against every listed path, noindex ↔ sitemap consistency, the internal-link graph with inbound counts, and the `/projects` + `/insights` publishing checks.
  - `scripts/check-sitemap.mjs` — existing sitemap validator (expected count 77, exclusions, approved guide routes).
  - `scripts/audit/lighthouse-matrix.mjs` — extended with an optional `LH_ROUTES` override so this phase could measure the routes it owns; the default route list is unchanged for continuity with the Phase 3/4 matrix.
- Evidence JSON for every claim is retained in `docs/audit/2026-12-26-phase7/`.

## Verified defects found at baseline

All were reproduced against the local build **and** against production HTML fetched read-only the same day, so they are live defects, not local-only artefacts.

| # | Route | Defect (measured) |
|---|---|---|
| 1 | `/projects` | Hero stat "Projects shipped **32**" while the grid says "All **34**" and "Showing 12 of **34**"; the meta description also said 32. Cause: `getProjectCards()` merges the 12 Render-API projects with the 32 static ones (10 of the 12 dedupe onto static entries → 34 rendered cards), while the stats were computed from the static list only. |
| 2 | `/insights` | Stat strip: "**0** Published so far — The article routes do not exist yet, so no card here links anywhere", while 2 guides exist as routes, are in the sitemap and are linked from the hub. |
| 3 | `/insights` | Standing note heading "Nothing Here Is Published Yet" and body "Six pieces are written and in review. None of them has an article page", while 2 of 17 cards are links. |
| 4 | `/insights` | Hero chips "7 Articles / 4 Themes" while the page renders 17 article cards across 6 topics. |
| 5 | `/insights` | FAQ answer "Why can I not read any of these? Because they are not finished…" — untrue for the two published guides. |
| 6 | Nav (client-rendered) | Insights mega-menu hint "Six pieces, all in draft". |
| 7 | `next.config.ts` | `/service/enterprise-ai` was documented in an adjacent comment as a 301 but used `permanent: true`, which Next serves as **308** — code and stated intent disagreed. |

Also confirmed, not a defect of this phase: the uncommitted `src/app/robots.ts` change adding `/api/` to every disallow group (Phase 3/4 work) is present in the local build; production's robots.txt does **not** have it yet, because nothing has been deployed.

### Audit-harness bugs found and fixed (not site defects)

Two of the baseline audit failures were faults in the new audit script itself, corrected before any fix was judged:

1. The sitemap origin check compared every `<loc>` against `origin + "/"` and rejected the home entry `https://asnexatech.com`. The sitemap and the home page's `<link rel="canonical">` both emit `https://asnexatech.com` (no trailing slash) — they agree; the check was wrong.
2. The published-count probe expected label-then-value ("Published so far 2") but the stat strip prints value-then-label ("2Published so far"), so the baseline reported `NaN`. Re-run against the saved pre-fix HTML the true baseline value is **0** published claimed vs 2 linked routes.

## Fixes applied (URLs and search equity preserved)

Every changed claim is now **derived from the data it describes**, so publishing or adding content cannot leave a count behind again:

- `src/content/pages/insights.ts` — `draftingCount` / `publishedCount` computed from `articles`; topic counts computed from `articles` (a topic's count includes its sub-topic, e.g. the Voice AI guide counts under Voice); stat notes, FAQ answer and file-level comments rewritten to match the two live guides.
- `src/app/insights/page.tsx` — hero chips computed as `articles.length` and `topics.length`; standing-note heading and body computed from `publishedCount`/`draftingCount`; queue and topic-section headings computed from list lengths.
- `src/app/projects/page.tsx` — hero stats, meta description and JSON-LD description all computed from the same `getProjectCards()` list the grid renders; the JSON-LD `ItemList` is now built from the cards that actually link to a detail page, so it can never enumerate a URL this build does not produce. `generateMetadata` counts the same list.
- `src/content/ds/navigation.ts` — Insights nav hint derived as `` `${articles.length} pieces, ${publishedCount} published` ``.
- `next.config.ts` — `/service/enterprise-ai` normalized to `statusCode: 301`; destination unchanged, so no equity is at stake.

**Not changed, deliberately:** all 77 sitemap URLs, every canonical, every noindex directive, all existing redirect destinations, and the 2 Render-backend project cards that have no detail route (see below).

## Verification results — final build

### Sitemap and coverage

`node scripts/check-sitemap.mjs` → **PASS**: 77 unique URLs, `/insights` included, excluded routes absent, only the two approved guides listed.

Coverage diff against `.next/prerender-manifest.json` (84 prerendered HTML routes):

- 77 listed URLs, **0 listed but not produced by the build** (only `/projects` is listed-but-dynamic; it renders on demand and was verified as a direct 200).
- 3 prerendered-but-unlisted routes are the deliberate industry alias redirects (`/industries/financial-services`, `-retail-ecommerce`, `-transportation-logistics` → 308 to their canonical), verified as redirects rather than content pages.
- The remaining unlisted routes are the intentional allowlist: noindex pages (`/privacy`, `/terms`, `/design-system`, `/admin/*`) and asset/error routes.
- **0 coverage gaps.**

### Crawl (rendered HTML, all 77 sitemap URLs)

`node scripts/audit/seo-crawl.mjs` → **77 pages, 0 failures**, identical to the baseline run. The only metadata difference between baseline and final crawls is `/projects`'s description, 32 → 34. Titles, descriptions, H1s, self-canonicals, indexability, OG/Twitter fields, social images, JSON-LD types, home-page reachability, per-bot robots behaviour and noindex on the four private pages all pass on both runs.

### Indexability audit (new)

`node scripts/audit/phase7-indexability.mjs` → **7 failures at baseline → 0 failures after the fixes.** The 7 baseline failures were: 6 site defects (table rows 1–4 — the published-count check fired as `NaN` because of harness bug #2, its true baseline value being 0 claimed vs 2 linked) and 1 harness bug (the sitemap-origin check).

| Check | Result |
|---|---|
| robots.txt | 200, plain text, no site-wide `Disallow: /`, sitemap declared on the canonical origin. 6 agents (Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot) × all 77 listed paths: **every listed path fetchable by every agent**; `/admin`, `/admin/login`, `/api/contact`, `/api/admin/projects` blocked for all 6. |
| Redirect matrix | 18 legacy paths: **15×301 + 3×308**, every one single-hop, every destination matching the expected path, none of them listed in the sitemap. The 3×308 are the in-app industry aliases (`permanentRedirect()` in `src/app/industries/[slug]/page.tsx`); 308 is a permanent redirect and Google treats it like a 301, so they were left as they are. Trailing-slash forms (`/about/`, `/projects/`, `/insights/`) 308 to their canonical. Unknown route → 404 with `noindex`. |
| Noindex ↔ sitemap | `/privacy`, `/terms`, `/design-system`, `/admin/login` all 200 + `noindex` and **none listed** in the sitemap. |
| Internal links | 78 distinct internal targets: **0 broken, 0 redirecting** (every link points straight at its final 200 URL). All 77 listed pages are reachable from the home page and have **≥1 inbound link — 0 orphans**. |
| Structured data | 5 pages parsed (`/`, `/projects`, `/insights`, both guides): all JSON-LD parses; Organization + WebSite on every page; `CollectionPage` + `ItemList` on `/projects`; `FAQPage` on `/insights`; `Article` on both guides; `<main>` landmark present on both guides. |

### The `/projects` and `/insights` publishing checks

- `/projects`: hero **34**, grid "All **34**", "Showing 12 of **34**", meta description **34** — one number everywhere. 32 of the 34 cards link to detail pages, and all 32 linked slugs are in the sitemap; the other 2 are Render-backend admin entries with no detail route, so they render as **unlinked titles** — no 404 risk, no sitemap entry needed. This is reported as a warning, not a failure, and was left as-is.
- `/insights`: "2 Published so far" matches the 2 linked guide routes; "15 Pieces in draft" matches the 15 non-linked cards; hero chips **17 Articles / 6 Themes** match the 17 rendered cards and 6 topic cards; standing note "2 Published, 15 Still in Review"; FAQ rewritten to the derived counts; the stale claims ("Nothing Here Is Published Yet", "The article routes do not exist yet", "no card here links anywhere", "Six pieces, all in draft") are gone from the page and from the nav hint. Both guides are linked from `/insights` and in the sitemap; both have only 1 inbound link (the hub) — recorded as a weak-linking warning below.

## Weak internal linking (observations, no change made)

15 listed pages have fewer than 3 inbound links: the 2 insights guides (1 each: `/insights`), 9 project pages (1–2 each: the hub plus a sibling project or a service page), and 4 service pages (`/services/technical-consulting-mvp`, `-ai-consulting`, `-web-development`, `-mobile-app-development`, 2 each). None is orphaned, and none is a verified defect — adding links would mean editing curated copy beyond this phase's remit. Registered here as a follow-up candidate.

## Indexing status of `/projects` and `/insights` — unverified

No Google Search Console, ranking or coverage data was available in this environment, so **this report does not claim that either page is (or is not) indexed**. What was verified:

- Production (read-only, same day): both routes return HTTP 200, `index, follow`, self-canonical, and appear in the production sitemap (77 URLs). `/projects` is dynamic (`cache-control: private, no-cache, no-store`), `/insights` is cached for a year.
- The on-page defects that could plausibly undermine their quality signals — contradictory counts, copy claiming nothing is published while routes exist, and a description that did not match the rendered grid — are fixed in this build.
- `site:` queries against DuckDuckGo and Bing from this environment returned no usable result lists (scraper responses), which is **inconclusive** and is not treated as evidence of non-indexation.

Confirming actual index status requires Search Console coverage data (or server logs) after deployment.

## Lighthouse SEO validation

Lighthouse 13.9.0, headless Chrome 158, three sequential runs per route and profile on the final build; mobile uses Lighthouse's default mobile preset, desktop its desktop config (the script asserts the effective form factor). Routes: `/`, `/projects`, `/insights`, `/insights/enterprise-rag-implementation-guide` — the pages this phase owns, plus home as the site-wide control. 24 runs total, no runtime errors. (One doc-comment edit landed after this matrix; a rebuild confirmed the rendered output is unchanged — byte-identical visible text and metadata on `/projects` and `/insights`, differing only in build-scoped asset hashes.)

| Route | Device | SEO | Perf | A11y | LCP (med) | CLS (med) | TBT (med) |
|---|---|---|---|---|---|---|---|
| `/` | mobile | **100** | 87 | 100 | 2,134 ms | 0.000 | 413 ms |
| `/` | desktop | **100** | 100 | 100 | 632 ms | 0.000 | 0 ms |
| `/projects` | mobile | **100** | 66 | 100 | 1,827 ms | 0.000 | 2,717 ms |
| `/projects` | desktop | **100** | 88 | 100 | 613 ms | 0.212 | 5 ms |
| `/insights` | mobile | **100** | 83 | 100 | 2,521 ms | 0.000 | 508 ms |
| `/insights` | desktop | **100** | 100 | 100 | 626 ms | 0.000 | 19 ms |
| guide (RAG) | mobile | **100** | 100 | 100 | 1,230 ms | 0.000 | 78 ms |
| guide (RAG) | desktop | **100** | 100 | 100 | 359 ms | 0.000 | 35 ms |

**SEO category = 100 on every one of the 24 runs**, i.e. Lighthouse's indexing audits — page is not blocked from indexing, has a meta description, descriptive title and link text, valid hreflang where applicable, no 4xx links on the page, legible type and a viewport — pass on all four routes on both profiles.

Performance columns are context, not a Phase 7 claim: this matrix has no matched before/after baseline (Phase 7 changed no rendering code path beyond counts and JSON-LD). Two observations sit outside this phase's remit and are already covered by register items B-04/B-05: `/projects` mobile runs at 66 with a 2,717 ms median TBT (the portfolio grid is the heaviest client component measured), and `/projects` desktop shows a 0.212 median CLS.

## Limits

- Everything above is a **local lab measurement** of one production build. No field data (CrUX/RUM), no Search Console, no PageSpeed API (quota-limited in the Phase 3/4 session). Lighthouse performance numbers are not INP.
- No deployment was performed. The robots `/api/` disallow, the 301 normalization and all content fixes take effect on `https://asnexatech.com` only after the approved deploy.
- The `/projects` card list depends on the live Render backend (32 static + up to 12 API projects, 3 s timeout). Because every count is now derived from the rendered list, a cold backend yields a consistent 32/32/32 rather than a mismatch — but the number itself varies with backend state.
- A passing user-agent robots test does not prove access from real Google/Bing/OpenAI IP ranges, and passing on-page checks do not guarantee indexing or a rich result.

## Reproduction

```sh
npm run build && npm run start -- --port 49153
node scripts/check-sitemap.mjs
node scripts/audit/seo-crawl.mjs http://127.0.0.1:49153 /tmp/phase7-seo.json
node scripts/audit/phase7-indexability.mjs http://127.0.0.1:49153 /tmp/phase7-indexability.json
LH_TOOLS=/path/to/node_modules LH_ROUTES='home=/,projects=/projects,insights=/insights,guide=/insights/enterprise-rag-implementation-guide' \
  node scripts/audit/lighthouse-matrix.mjs http://127.0.0.1:49153 /tmp/asnexa-lighthouse-phase7
```

## Repository checks (final build)

| Check | Result |
|---|---|
| `npm run build` | **PASS** (105/105 static pages generated) |
| `./node_modules/.bin/tsc --noEmit --incremental false` | **PASS**, 0 errors |
| `npm run lint` | **PASS**, 0 errors, 43 pre-existing warnings (same count as the Phase 0 register) |
| `npm run no-gradients` | **PASS**, 270 approved baseline findings, none new |
| `npm run contrast` | **PASS**, all token pairs meet WCAG AA in both themes |
| `node scripts/check-sitemap.mjs` | **PASS**, 77 unique URLs |

## Gate

**PASS (local scope), with named unverified items:** all automated checks — sitemap validation, 77-page crawl, indexability audit (0 failures), redirect matrix, per-bot robots, noindex consistency, link graph, structured data and Lighthouse SEO 100/100 on every run — pass on the final build. Not covered by this gate: actual index inclusion of `/projects` and `/insights` (needs Search Console after deploy), field CWV/INP, and production behaviour of this build (not deployed).
