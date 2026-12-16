# Phase 5 — Performance and Core Web Vitals

**Status: current local mobile target passes; staging and field CWV remain unverified.** The original Phase 5 sample below recorded mobile medians of 78 (home) and 80 (contact). A matched fresh 12-run follow-up on 17 December 2026 measured 95 and 99 respectively. The contact bundle remains fixed at 879,489 bytes. No source optimization was retained in this follow-up because the fresh baseline already clears the 90 target and no safe candidate had evidence of a score gain without visual or behavior risk.

## Method

- Local optimized Next.js 16.4.6 build, Lighthouse 13.8.0, headless Chrome 158.0.8127.88.
- Three cold Lighthouse runs per route and device profile for `/` and `/contact`; desktop uses Lighthouse's desktop preset, mobile its mobile preset. Browser cache is reset for each run.
- A second three-run-per-device contact set was captured against a temporary baseline build with the original `simple-icons` import and hidden entrance state. Other worktree changes were preserved, and the final source was restored and rebuilt afterward.
- Bundle values are generated route first-load JavaScript estimates in uncompressed bytes. Lighthouse scores are 0–100; LCP and TBT are the median of three runs. This is a repeatable local lab comparison, not field data.

## Lighthouse results

| Route / device | Before median: score / LCP / CLS / TBT | After median: score / LCP / CLS / TBT | Per-run after scores |
|---|---:|---:|---:|
| Home / mobile | No controlled before run; earlier single report was 73 / 2,246 ms / 0.007 / 1,218 ms | **78 / 2,158 ms / 0.007 / 839 ms** | 77, 84, 78 |
| Home / desktop | No controlled before run | **99 / 654 ms / 0 / 81 ms** | 100, 88, 99 |
| Contact / mobile | **51 / 18,441 ms / 0 / 1,151 ms** | **80 / 1,405 ms / 0 / 853 ms** | 80, 91, 76 |
| Contact / desktop | **79 / 3,704 ms / 0 / 103 ms** | **100 / 399 ms / 0 / 43 ms** | 100, 99, 100 |

The controlled contact baseline and final runs used identical Lighthouse/Chrome versions, route, local host, and profiles. Contact mobile LCP fell 17.04 seconds (92.4%); desktop LCP fell 3.31 seconds (89.2%). Mobile score improved 29 points, but remains 10 points below target. Run-to-run TBT variation is high; mobile contact TBT ranged from 373 to 1,230 ms after the change.

The earlier 12 December Lighthouse report is a separate historical sample, not used as the controlled before value. Its single contact sample was 47 / 18,985 ms and home was 73 / 2,246 ms.

## Bundle findings and changes

The old `/contact` route estimate was **6,149,097 bytes** (5.87 MiB), including a **5,274,680-byte** generated chunk. Inspection traced that chunk to `simple-icons`' root barrel pulled into the client graph by the contact brand-icon helper. That helper uses six marks. Those six paths are now inlined locally, keeping the full catalog out of the contact client graph.

After the change, `/contact` is **879,489 bytes** (0.84 MiB), an **85.7%** reduction (5,269,608 bytes). `/` is **1,208,958 bytes** (1.15 MiB), consistent with its earlier 1.21 MB estimate; it did not depend on that contact-only brand helper.

The contact intro panel also previously rendered with `opacity: 0` until hydration and its entrance animation. Lighthouse identified the intro paragraph as the LCP element. It now renders visible in server HTML and at first paint; the form and below-fold animations remain. This brought contact mobile LCP from about 7.09 seconds after bundle splitting alone to 1.41 seconds in the final three-run median.

## Loading, assets, hydration, and caching

- **Contact completion:** Lighthouse completed full page navigation and collected traces for every run. The earlier nine-second CDP window that left `loadEventEnd` at zero is no longer a reproduced blocker.
- **Images:** the contact LCP is text, not an image. Contact's map iframe already uses native `loading="lazy"`; site photography uses `next/image` with responsive sizing and modern formats. Lighthouse's remaining image finding is the assistant mascot's 272×408 `body.webp`, rendered at 64×96 in the sampled mobile viewport (estimated 18 KiB excess). The asset is loaded with the delayed assistant widget, outside the contact LCP path; it is a small follow-up optimization.
- **Fonts:** the app self-hosts fonts through `next/font`, uses `display: swap`, and Lighthouse's font-display insight passes. Four font files totaling about 317 KB were requested in the contact trace. No external font request or font-induced CLS was observed, so font definitions were kept unchanged.
- **Render-blocking CSS:** Lighthouse estimates 570 ms savings from the two shared stylesheets (45.3 KB and 2.8 KB transferred in the contact trace). They are global design-system CSS; deferring them without route-scoped CSS would risk an unstyled first paint. This is a measured remaining opportunity, not a fixed issue.
- **Caching:** Lighthouse's cache insight and back/forward-cache audits pass for this local build. CDN/production cache headers were not measured.
- **Hydration and main thread:** the final contact mobile trace reports about 161 KiB of unused JavaScript and 15 long tasks in one sample; the largest attributed chunk was 234 KB uncompressed. The contact intro no longer waits for hydration, but elevated mobile TBT still limits the performance score. No hydration mismatch was observed in these audits.
- **Dependencies:** `lenis`, `motion`, `framer-motion`, `simple-icons`, and `react-icons` have source references, including deferred/dynamic imports. `@next/third-parties` has no runtime import in `src` (only a comment references it) and is a removal candidate. It was left unchanged because the root package/lockfile are being edited separately in the current worktree.

## Acceptance and remaining work

| Requirement | Result |
|---|---|
| Contact and home JavaScript estimates investigated | **PASS** |
| Contact bundle reduced by measured code splitting | **PASS** |
| Three comparable runs per device on both key pages | **PASS** |
| Contact functionality smoke (success, provider failure/retry, duplicate, timeout, wrong origin) | **PASS**, via `scripts/verify-contact-flow.mjs` |
| Desktop performance 90+, LCP ≤2.5 s, CLS ≤0.1 | **PASS** on both routes' medians; fresh follow-up 100/100 |
| Mobile LCP ≤2.5 s and CLS ≤0.1 | **PASS** on both routes; fresh follow-up medians 2,131 ms / 0 CLS home and 1,374 ms / 0 CLS contact |
| Mobile performance 90+ | **PASS in fresh follow-up** (home 95, contact 99 median); original Phase 5 sample was 78/80 |
| Staging, real-device, or field CWV | **NOT MEASURED** |

At the time of the original Phase 5 run, the remaining mobile score gap was primarily blocking/TBT and shared route work. The fresh follow-up below cleared the 90+ local threshold. Staging, physical-device and field CWV evidence remains open.

## Build and verification

- `npm run build`: **PASS** on the final restored optimized tree (Next.js 16.4.6; Turbopack; 103 prerendered routes).
- `node scripts/verify-contact-flow.mjs`: **PASS** with mock delivery, including retry and idempotency cases.
- Lighthouse matrix and raw JSON are in `/tmp/asnexa-*.json`; they are intentionally temporary local artifacts. This report records their reproducible medians and conditions.

No claim is made about production CDN behavior, field Core Web Vitals, or performance on a physical mobile device.

## Follow-up — 17 December 2026

### Fresh matched measurement

The production build was measured locally with Lighthouse **13.8.0** and Chrome **158.0.8127.88**, using the same headless Chrome flags and mobile/desktop presets as the original method. Each route/device pair had three cold runs. Median LCP, TBT and CLS are reported below. Bundle size is the build's uncompressed first-load JavaScript estimate from `.next/diagnostics/route-bundle-stats.json`.

| Route / device | Fresh baseline: score / LCP / TBT / CLS / JS | Final: score / LCP / TBT / CLS / JS |
|---|---:|---:|---:|---:|
| Home / mobile | **95** / 2,131 ms / 202 ms / 0 / 1,208,958 B | **95** / 2,131 ms / 202 ms / 0 / 1,208,958 B |
| Home / desktop | **100** / 623 ms / 0 ms / 0 / 1,208,958 B | **100** / 623 ms / 0 ms / 0 / 1,208,958 B |
| Contact / mobile | **99** / 1,374 ms / 86 ms / 0 / 879,489 B | **99** / 1,374 ms / 86 ms / 0 / 879,489 B |
| Contact / desktop | **100** / 379 ms / 0 ms / 0 / 879,489 B | **100** / 379 ms / 0 ms / 0 / 879,489 B |

“Final” is the same measured production tree: no source change was accepted, so the baseline runs are also the final evidence. The report's earlier 78/80 scores and higher TBT remain useful historical results, but they did not reproduce in this fresh run set. Fresh mobile scores were 97/95/92 for home and 99/99/99 for contact. The LCP and CLS limits pass in every fresh run.

Raw Lighthouse JSON is in `/tmp/asnexa-baseline-{mobile,desktop}-{home,contact}-{1,2,3}.json`. The bundle analyzer was run with `npx next analyze --output --snapshot phase5 --experimental-app-only`; its route-filtered exports are in `/tmp/asnexa-analyze-{home,contact}.jsonl`.

### Analyzer findings

The Next.js Turbopack analyzer confirms the first-load route estimates above. Largest emitted client groups and their import reasons:

| Route | Analyzer output | Size | Why it is reachable |
|---|---|---:|---|
| Home | `1ewahy6ijfo8x.js` | 394 KB | Home client island modules: HeroStage, IndustryFan/Grid, DemoLab, RoiCalculator, ProjectBrief and related photo/reveal code. These are imported by the home sections. |
| Home | `2u46frxk7qcm5.js` | 228 KB | Next/React App Router bootstrap and client runtime. Required by the route's client boundaries. |
| Home | `0e8g46rd9_8qk.js` | 156 KB | Shared Next client/router modules used for App Router navigation and hydration. |
| Home | `3z8wgq5m7ki6d.js` | 142 KB | `motion` animation runtime, reached by home interactive and animated components. |
| Contact | `2u46frxk7qcm5.js` | 228 KB | Next/React App Router bootstrap and client runtime. |
| Contact | `0e8g46rd9_8qk.js` | 156 KB | Shared Next client/router modules. |
| Contact | `3p32v8pqn31dm.js` | 149 KB | Assistant markdown rendering (`react-markdown` and `remark-gfm`), behind the deferred assistant widget. |
| Contact | `0yupxw6syj_67.js` | 111 KB | Shared portfolio/site data used by global floating chrome and public components. |
| Contact | `10ozpxk3t9438.js` | 70 KB | GSAP runtime, loaded by the motion helpers when their visibility/interaction gates require it. |
| Contact | `28f87ao2kmnqv.js` | 46 KB | Contact console's Framer Motion features and its named Lucide icons. |

The analyzer also shows a **899 KB async WebGL vendor output** (`2ti09kig-s2zn.js`, `@react-three/fiber` and related scheduler packages) connected to the dynamically imported `FooterScene`. It is not part of either route's measured first-load bundle. The Three.js scenes already use dynamic imports and visibility/idle gates. The simple-icons root import remains in `TechLogo`, but the analyzer shows it in the server graph rather than these client outputs; it does not inflate Home or Contact JavaScript. Contact's six brand marks remain local inline paths, and its 879,489-byte estimate did not regress.

### Remaining findings and decisions

- **Long tasks:** Home mobile recorded 6–9 tasks over 50 ms per run. The largest was 294–379 ms attributed to the page document; the largest named script was the 234 KB shared client chunk `3hhvkmrxpr4rk.js` (108–184 ms). Contact mobile recorded 4–6 tasks over 50 ms; the page task was 134–185 ms and that same shared chunk was 78–150 ms. These tasks vary substantially between cold runs. Desktop TBT was 0 ms median on both routes.
- **Unused JavaScript:** a representative home mobile run estimated 48 KiB savings, mainly from `2cql57i-96sj_.js` and the shared `3hhvkmrxpr4rk.js`. A representative Contact mobile run estimated 161 KiB, including 92 KiB from a prefetched route chunk, 50 KiB from the shared chunk and 23 KiB from the shared runtime. The heavy assistant/markdown and WebGL groups are already deferred. Further delaying the assistant could improve a lab trace but would delay the site's contact option, so it was not changed without a repeatable score need.
- **Render-blocking CSS:** Lighthouse estimates about 600 ms savings from the shared 45,283-byte stylesheet and 160 ms from the 2,844-byte stylesheet. They contain global Tailwind/design-system rules used in the server-rendered first paint. Deferring them as whole files would create unstyled content and a possible shift; safe route-scoped critical CSS extraction is not a narrow follow-up. No CSS loading change was made.
- **Imports and icon catalogs:** the Contact `simple-icons` root-barrel problem remains fixed; no new client-side icon catalog issue appeared. Named Lucide imports tree-shake to the icons used. `@next/third-parties` has no runtime import, so it does not appear in these client outputs; dependency removal was left out because package files already have unrelated worktree edits.
- **Visual/functional changes:** none. Contact form flow, retry/idempotency, rate limits, CSP, privacy notice, `/privacy` noindex, copy and layout were not changed.

The mobile 90+ target now passes in the local lab. Follow-up remaining work is field/staging measurement and a separate, route-scoped review of the shared CSS and named 234 KB runtime task if future matched runs regress. Raising the assistant idle delay or changing stylesheet loading was not justified by these scores and would risk widget responsiveness or first-paint styling.

### Follow-up verification

- `npm run build`: **PASS** (optimized Turbopack build; 103 prerendered routes).
- `npx tsc --noEmit`: **PASS**.
- `node scripts/verify-contact-flow.mjs`: **PASS**, mock-provider success/failure/retry/idempotency/timeout/origin cases; no real delivery.
- `node scripts/check-privacy-draft.mjs`: **PASS**, unresolved owner values remain noindex.
- `npm run lint`: **PASS**, 0 errors; 43 warnings remain in existing files.
