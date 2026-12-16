# Phase 0 — Repository discovery and baseline audit

**Date:** 2026-12-14  
**Status:** PASS for the approved local-only scope; staging and production checks remain pending.  
**Scope:** Read-only repository and supplied-document inspection. No application code or configuration changed.

## Required phase report

| Field | Phase 0 result |
|---|---|
| Phase / status | Repository discovery and baseline audit — **PASS for local-only work**, as approved by the owner. Staging/production verification is explicitly outside available access. |
| Audit findings | B-01 confirmed placeholder privacy policy; B-02 confirmed locally at 768/1024/1440; B-03 brief is disclosed as local-only while contact API exists; B-06 claims visible without provided evidence; B-07 Gmail recipient in source; B-08 provenance unknown. A-01 through A-05 are in the issue register. |
| Changes | Added this baseline report, issue register, and local screenshot artifacts. No application/runtime configuration changes. |
| Visual impact | None to the site. Evidence captures show the current visual design; no proposed visible changes have been applied. |
| Verification | `npm run build` first exposed an orphaned lock and sandbox `EPERM`; after stopping the confirmed orphan and running through approved local elevation, build PASS. `npm run dev -- --hostname 127.0.0.1 --port 3000`; read-only GET smoke; Google Chrome 158.0.8127.88 screenshots. |
| Before vs after | No application before/after exists. Baseline screenshots are retained; local H1 clipping observed at 768/1024/1440. No Lighthouse before/after comparison. |
| Regressions | Baseline local dev emitted a reduced-motion warning and hydration mismatch (A-04); remediation and local recheck are documented in Phase 1. |
| Gate | **Passed for local development scope.** Local routes/screenshots and build are reproducible; owner confirmed no staging exists. Staging/production-only controls remain labeled pending. |
| Rollback | Phase 0 itself changed only evidence files. Application remediation has a separate Phase 1 rollback. |
| Next action | Phase 0 passed for the user-approved local-only scope; proceed sequentially to Phase 2 after Phase 1 report. |

## Objective and boundaries

The PDF is a historical public-site audit dated 2026-12-14. Its scores and findings are not treated as current measurements. This phase records source evidence, existing repository evidence, unknowns, and the requirements for a safe baseline. Production was not contacted, forms were not submitted, and no deployment, DNS, email, or third-party changes were made.

The applicable visual lock is the supplied master prompt: retain the purple identity, fonts, hierarchy, imagery, components, themes, layout, section order, spacing, navigation, and animation. Only narrowly necessary defect/accessibility/performance corrections are permitted without further approval. Any material visible copy, navigation, CTA, layout, animation, or new-page change requires a current/proposed comparison and owner approval first.

## Repository and runtime inventory

| Area | Observed evidence |
|---|---|
| Git | Branch `main`; HEAD `1c13b3e` (`merge: consolidate phase-2a-lead-fixes (superseded by phase-2b, tree kept from latest)`); working tree was clean at discovery. |
| Package manager | npm; `package-lock.json` present. |
| Framework | Next.js `16.4.6`, React `19.3.0`, TypeScript 5; Next.js uses Turbopack for the observed build. Repository instructions require consulting the matching bundled Next.js docs before any code changes. |
| Hosting/build | Cloudflare Workers via OpenNext; `wrangler.jsonc`, `open-next.config.ts`, `cloudflare/worker.mjs`; D1 `LEADS_DB`, contact/chat rate-limit bindings, observability configured. No staging deployment URL was identified in the inspected deployment config. |
| Main route families | Home `/`; `/about`, `/contact`, `/work`, `/projects` and `/projects/[slug]`, `/services` and service detail routes, `/industries/[slug]` plus bespoke industries, `/blog` and `/blog/[slug]`, `/platform/stack`, `/company/careers`, `/privacy`, `/terms`, `/insights`, `/robots.txt`, `/sitemap.xml`; `/admin/**` and `/api/**` routes exist. Exact route files are inventoried under `src/app/`. |
| Conversion paths | Homepage includes `ProjectBrief`; contact page renders `ContactConsole`; `/api/contact` sends email via Resend when configured and stores a lead in D1 after responding; optional backend mirroring is configured. Lead database/provider delivery, logging, deduplication, and staging behavior were not exercised. |
| Privacy | `/privacy` exists but its visible content is explicitly a placeholder awaiting qualified counsel. `NEXT_PUBLIC_PRIVACY_URL` is optional; source comments say the privacy link remains planned until configured. Actual data inventory, retention, rights workflow, and vendor disclosures are unverified. |
| SEO | `src/app/robots.ts` gates indexing on `NEXT_PUBLIC_ALLOW_INDEXING`; `src/app/sitemap.ts` generates route entries; page metadata and JSON-LD are present in source. Their rendered staging output was not verified. |
| Security | `public/_headers` configures immutable caching only for `/_next/static/*`; Worker/Next response policy also has source implementation, but actual staging response headers/TLS are unknown. No vulnerability scan was run. |
| Assets and design | `public/` contains branded assets, hero imagery and extensive industry/project imagery. Existing screenshots are in `docs/screenshots/`; the design-system notes are in `docs/DESIGN-SYSTEM.md`. Screenshots were not recaptured in this phase. |
| Third parties/data | Source references Resend, D1, optional Express backend, optional Upstash, optional MongoDB, and external social/media links. Runtime configuration and consent/event behavior were not inspected on staging. |
| Analytics/search access | No GSC, analytics, CRM, or field CrUX access was established from repository inspection. |

## Historical audit reproduction matrix (B-01 to B-08)

Labels: **confirmed in source** means current code visibly exhibits the condition; **partially present** means there is a relevant implementation but acceptance is not met; **pending** means runtime/owner evidence is required; **not reproduced** means the historical observation was not confirmed by source inspection alone.

| ID | Historical claim | Phase 0 finding and evidence | State / next evidence |
|---|---|---|---|
| B-01 | Privacy notice incomplete | **Confirmed in source:** `/privacy` says the page is a placeholder and that counsel-drafted text will be published. Footer privacy link is conditional on `NEXT_PUBLIC_PRIVACY_URL`. The contact API collects name, email and message and can store them in D1; exact visitor-facing disclosures and data handling must be reconciled. | **Open, high.** Requires verified data/vendor/retention/rights inventory and owner/legal-approved text. No legal language drafted. |
| B-02 | Animated homepage H1 clipped | **Reproduced locally:** headless Chrome screenshots show the hero H1 extending beyond the viewport at 768, 1024 and 1440 CSS px. At 320 and 375px the current text wraps and is visible in the captured initial state. This is local development evidence, not staging evidence; only one animation state was captured. | **Confirmed locally; staging pending, high.** Reproduce on staging at all listed widths, 200% zoom and every headline state before changing CSS. |
| B-03 | Homepage brief not connected | **Confirmed by source and clearly disclosed:** `ProjectBrief` is frontend-only, builds/copies a summary, and says nothing is sent/stored. A separate `/contact` page and `/api/contact` route exist, so an alternative enquiry path may work, but no staging delivery has been verified. | **Partially present, high.** Do not call the brief broken/misleading; it is labeled. Need approved destination/provider and a synthetic staging delivery exactly once, with error/retry/idempotency and privacy checks. |
| B-04 | Mobile LCP 3.5s / performance 88 | Not reproduced. Repository's `docs/lighthouse-report.md` records an older local Lighthouse 13.8.0 run from 2026-12-12: homepage mobile score 0.73 and LCP 2,246 ms; contact score 0.47/LCP 18,985 ms; other templates vary. These are historical repository notes, not a fresh comparable run. | **Pending, medium.** Fresh 3–5 matched runs on approved staging required; field data separate. |
| B-05 | Desktop unused JS 2,207 KiB / total 3,585 KiB | Not reproduced. No fresh bundle/network trace or treemap captured. The repository's older Lighthouse note reports high TBT on several routes, but does not establish these payload estimates. | **Pending, medium.** Capture network payload and bundle composition on approved staging/build before optimization. |
| B-06 | Healthcare/compliance claims need evidence review | **Confirmed in source:** healthcare content includes “HIPAA- and GDPR-ready,” PHI encryption/access logging, compliance-focused claims, named standards/integrations, and references to signing a BAA. Evidence and professional review were not supplied. | **Open, high review.** Build claim/evidence register; owner/legal/clinical review needed before editing visible claims. No claim treated as substantiated. |
| B-07 | Gmail contact; branded authentication unknown | **Confirmed in source:** `/api/contact` defaults its recipient to `asnexatechnologies@gmail.com`; other site data also lists Gmail. Wrangler sender is `AsNexa Website <noreply@mail.asnexatech.com>`. SPF/DKIM/DMARC and delivery were not checked. | **Open, trust.** Owner to confirm approved public inbox; DNS/provider inspection only when authorized. |
| B-08 | Case-study permission/provenance unknown | Repository contains project/case-study pages and outcome language; source inspection cannot establish client permission or metric provenance. | **Pending, trust.** Owner to provide approved claim/evidence and permissions register. |

Other historical risk areas (security headers, dependencies, accessibility, crawl/indexability, analytics/CRM attribution, ops/backup) remain **pending runtime evidence**. The historical PDF itself says no exploit was established and those checks are not confirmed vulnerabilities.

### Additional source-level item for later verification

`src/app/api/contact/route.ts` visibly logs the visitor's name and email when mail configuration is missing or Resend delivery fails, and the route comments describe the email as primary while D1 storage runs after the response. This is a privacy/data-minimization concern to verify against actual logging access/retention and the approved recovery process; it is not a confirmed deployed exposure. The route source also does not show request idempotency or an origin/CSRF check. Applicability and any mitigation must be verified in the real request context before classifying this as a vulnerability.

## Baseline execution and limitations

| Check | Command / environment | Result |
|---|---|---|
| Git state | `git status --short`, `git branch --show-current`, `git log -1 --oneline` | Clean at start; branch `main`; HEAD recorded above. |
| Environment-file guard | Executed as part of `npm run build` | PASS: `[check-env-files] OK: no secret-bearing .env* files in the repo root`. No secret values were printed. |
| Production build | `npm run build` (Next.js 16.4.6) | Initial sandboxed attempts failed/stalled as described below. The same build later passed outside sandbox; compiled, typechecked and prerendered 103/103 pages. |
| Local HTTP smoke | `npm run dev -- --hostname 127.0.0.1 --port 3000`; read-only GETs to local routes | Local runtime and route smoke PASS. No staging exists per owner. |
| Browser screenshots | Headless Chrome 158.0.8127.88, DPR 1, reduced motion, initial hero state, 320/375/768/1024/1440px | Captured and retained under `docs/audit/phase-0-screenshots/`; visible clipping at 768/1024/1440. 200% zoom and other states not checked. |
| Lighthouse, accessibility and visual comparison | Not run | No current Lighthouse run, accessibility tree/manual checks, dark theme, or before/after comparison. Historical Lighthouse/screenshot docs are not substituted for fresh evidence. |
| Form/API delivery | Not run | No synthetic form was submitted. Runtime secrets/providers and approved staging destination were not verified; no real enquiry was sent. |
| Production | No requests made | Explicitly excluded. |

**Follow-up local baseline:** after a permitted local server start (`npm run dev -- --hostname 127.0.0.1 --port 3000`), the following GETs succeeded: `/` 200 (586,295 bytes), `/contact` 200 (175,760), `/privacy` 200 (23,314), `/industries/healthcare` 200 (402,078), `/robots.txt` 200, `/sitemap.xml` 200 (8,740), and `/not-a-real-route` 404. Homepage metadata was title `AsNexa Technologies | Applied AI, Voice Agents & Automation`, canonical `https://asnexatech.com`, and `noindex, nofollow`. `robots.txt` was `Disallow: /`; sitemap output nevertheless listed canonical production URLs. The local dev response included `Content-Security-Policy-Report-Only` (not enforced), HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and Permissions-Policy. This is local configuration evidence only; it does not establish what staging or production serves.

Headless Chrome `158.0.8127.88`, DPR 1, reduced-motion preference, viewport 1000px tall, captured initial hero state at 320, 375, 768, 1024, and 1440px. PNGs are retained in `docs/audit/phase-0-screenshots/`. These screenshots include the Next.js development indicator; that indicator is not part of the site's production design. The 768/1024/1440 hero text visibly clips, confirming B-02 in the local runtime. The dev server also emitted a reduced-motion warning and a React hydration attribute mismatch in motion-rendered content (recorded as A-04; production/staging reproduction is pending). No 200% browser zoom, alternate animation state, keyboard, screen reader, dark-theme or Lighthouse run was captured.

## Proposed sequential phase plan

1. Phase 1 — responsive hero and integrity fixes for reproduced B-02 / UX issues.
2. Phase 2 — lead/demo flow reliability for B-03, after the owner confirms the approved staging destination/provider.
3. Phase 3 — privacy, trust, email, healthcare claims and case-study evidence for B-01, B-06, B-07, B-08, after verified facts and wording approval.
4. Phase 4 — application security, architecture and reliability review using authorized staging evidence.
5. Phase 5 — performance and Core Web Vitals (B-04, B-05) using reproducible baselines.
6. Phase 6 — manual and automated accessibility/cross-device review.
7. Phase 7 — technical SEO/indexability/schema crawl on authorized staging; preserve existing URLs.
8. Phase 8 — evidence-based service content and international SEO strategy; visible copy/new pages require approval.
9. Phase 9 — conversion measurement/attribution only with approved analytics/CRM vendors and privacy behavior.
10. Phase 10 — integrated QA, release readiness and handover; no production deployment without explicit approval.

Each phase will require its own report, before/after evidence, regression checks, safe rollback, and PASS gate before dependent work proceeds. No production deployment is included.

## Phase 0 gate

**PASS for local-only scope.** The owner confirmed there is no separate staging environment and authorized local testing. Key routes are reproducible locally, initial responsive screenshots are retained, and B-02 is confirmed in source/runtime. A clean optimized Next.js 16.4.6 build passes when invoked outside the sandbox. A-04's home-page hydration mismatch was reproduced and corrected/rechecked in Phase 1. Local Lighthouse baselines and deeper all-template, zoom, theme and assistive-technology checks remain assigned to their later phases. Staging/production behavior remains unverified and is not represented as passed.

### Owner decisions recorded

- Local development is the only approved test environment; no separate staging is available.
- Synthetic lead tests may use a mocked email provider or local test integration only; no real email or production enquiry.
- The owner is primary approver for business facts, privacy drafts and case-study permissions.
- Healthcare compliance and clinical claims require qualified professional review.

### Rollback

The local review branch is `codex/asnexa-local-remediation`. The first build attempt left a live `next-build` process holding `.next/lock` because the sandboxed command's worker subprocess did not exit when the wrapper was interrupted. I confirmed PID 64408 held the lock, confirmed no other build was using it, and stopped only that abandoned build process. The clean retry inside the sandbox then revealed `spawnSync tsc --showConfig` returned `EPERM`; Next printed “Could not parse output from TypeScript's --showConfig.” Running the same repository build through the approved elevated local execution path completed successfully, compiled with Turbopack in 2.2s, type-checked in 2.9s and prerendered 103/103 pages. No `.next/lock` file was manually removed. Build emitted expected warnings that optional local admin/chat/database secrets were unset; no secrets were printed. Rollback of the code phase remains file-level; the `.next` build artifacts are ignored local outputs.
