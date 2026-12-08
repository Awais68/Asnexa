# AsNexa Technologies: Homepage (Phase 1)

Animated, server-rendered homepage for AsNexa Technologies. Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, React Three Fiber, Motion for React and GSAP ScrollTrigger.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
# production
npm run build && npm run start
```

No API keys are needed. Optional environment variables are listed in `.env.example`.

**Where values go.** OpenNext compiles every `.env*` file into the worker
bundle, so `.env*` files hold public build values only: `.env.production`
(committed) sets `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_ALLOW_INDEXING`.
Secrets go in `.dev.vars` (gitignored; read by `wrangler dev`/`preview` and,
via `next.config.ts`, by `next dev`) and in production via
`npx wrangler secret put <NAME>`.

`npm run build`, `deploy`, `preview` and `upload` start with
`scripts/check-env-files.mjs`, which fails the build if the repo root holds any
`.env*` file other than `.env.example` and `.env.production`, or if
`.env.production` has a key that is not `NEXT_PUBLIC_*`. See
`docs/SECRETS-INCIDENTS.md`.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for canonical tags, OG URLs, sitemap, robots and JSON-LD. | `https://asnexatech.com` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set to `true` **only** on the approved production deployment. Otherwise robots.txt disallows everything and pages send `noindex`. | `false` |
| `NEXT_PUBLIC_PRIVACY_URL` | Approved privacy policy URL. Until it is set, the footer shows "Privacy Policy · Planned" with no link. | unset |

> If `next dev` ever serves unstyled pages after big CSS changes, stop it and delete `.next/dev` (stale Turbopack dev cache). Production builds are not affected.

## What's on the page

| Section | Anchor | Notes |
| --- | --- | --- |
| Header + mega menus | – | Services ▾ / Industries ▾ / Our Tech ▾ / About / Start a Project. Click, ArrowDown to enter, Escape (focus returns to trigger), outside click, focus-leave closes. Mobile drawer with expandable groups, focus trap, Escape, scroll lock. |
| Hero | `#top` | Static SVG still (initial render, LCP-safe) → lazy WebGL AI core after idle. HTML labels projected from 3D positions. Motion toggle. |
| Services | `#services`, `#service-<slug>` | 9 services in Build / Applied AI / Integrate & Advise. Chatbot vs RAG explainer. CTA preselects the service in the brief. |
| Interactive demo | `#demo` | Voice booking with handoff, lead→CRM with human review, cited RAG answer. Run / step / reset. "Ask AsNexa" preset Q&A. |
| Industries | `#industries`, `#industry-<slug>` | GSAP fan-out of 6 featured cards (desktop), carousel with buttons/arrows/swipe (all sizes), grid of all 13 (7 marked Proposed). |
| About / How we work | `#about` | Office image with GSAP asymmetric clip-path reveal; Discover → Prototype → Build → Launch. |
| Our tech | `#technology`, `#tech-<id>` | Expandable `<details>` categories (work without JS); menu links auto-open them. |
| Markets + FAQ | `#markets`, `#faq` | US / Canada / UK, starting-point helper, visible short answers. |
| Start a project | `#start` | Frontend-only brief builder → copyable summary. Clearly states nothing is sent. |
| Footer | – | Deep plum, lazy particle-ribbon canvas (mounts only near footer) over static SVG art. |

### Implemented vs simulated vs future

- **Implemented:** navigation, menus, drawer, all anchors, 3D scenes + fallbacks, motion toggle, demos' UI/state, brief builder, copy-to-clipboard, SEO plumbing.
- **Simulated (fictional data, deterministic):** all three demos and Ask AsNexa. No calls, no CRM, no AI API, no microphone, nothing stored.
- **Not connected:** project inquiry submission (no endpoint/calendar provided), privacy policy URL, production domain.

## Architecture

```
src/
  app/            layout (fonts, metadata, robots meta), page, robots.ts, sitemap.ts, opengraph-image.tsx, icons
  content/        typed collections: services, industries, technology, regions, site (hero, process, FAQ), demos
  components/
    sections/     one file per homepage section (server components where possible)
    three/        hero-geometry (shared math), HeroStill (SVG), HeroScene/FooterScene (R3F), *Visual (lazy + gating)
    ui/           Icon, SectionHeading, Sweep
  lib/            prefs store (motion/WebGL/save-data/active scene), brief-store (service preselect)
```

**Motion ownership (no property is animated by two libraries on one element):**
- Three.js / R3F: canvases only.
- Motion for React: menus, drawer, card hover/focus, demo tabs/steps, Ask panel, brief transitions, headline sweep, active industry card lift (inner element).
- GSAP ScrollTrigger: industry fan-out (outer slot element) and the office image clip-path reveal. No pinning, no scrubbing, no scroll hijacking.

**Performance and accessibility guards**
- Hero renders a static SVG first; the R3F bundle loads with `next/dynamic` after `requestIdleCallback`, only when WebGL is available, data saver is off and motion is on.
- DPR capped (`[1, 1.75]` hero, `[1, 1.5]` footer), low geometry counts, no post-processing.
- Loops pause when offscreen (IntersectionObserver), in hidden tabs, when motion is off (`frameloop="demand"`), and the hero yields while the footer scene is visible, so the two loops never run together.
- `prefers-reduced-motion` defaults motion off (user can opt in), and CSS animations stop. Visible "Pause/Play motion" in hero and footer.
- One H1, landmarks, skip link, visible focus rings, 44px touch targets on primary controls, aria-live for demo progress and carousel, fixed aspect ratios to avoid layout shift.

## Cloudflare: Next.js batcher patch (temporary)

`patches/next+16.4.6.patch` (applied by `postinstall` via patch-package) gives
every call to Next's `ResponseCache` `getBatcher` / `revalidateBatcher` a
unique key. Unpatched, those batchers let a request join a render that another
request started. On Cloudflare Workers a promise can only settle inside the
request that created it, so when that first request ended early (an aborted
prefetch is enough), every later request for the same page hung forever:
500s and Error 1101, permanently per isolate. The only cost is that two
simultaneous requests for one page render twice.

`scripts/check-batcher-patch.mjs` runs in `npm run deploy` / `preview` /
`upload` after the OpenNext build. It fails the build if any batcher in
`.open-next` is unpatched, so an upgrade cannot silently drop the patch.

**Remove this patch once the upstream fix ships in a release.** Tracking:
[opennextjs-cloudflare#1464](https://github.com/opennextjs/opennextjs-cloudflare/issues/1464)
and its fix PR [#1532](https://github.com/opennextjs/opennextjs-cloudflare/pull/1532).
Both target the same bug class in the `"use cache"` dedupe, not the
`ResponseCache` batcher patched here, so check the released fix also covers the
batchers. To verify: delete the patch and the guard step, deploy, abandon a
burst of in-flight requests (`curl --max-time 0.05`), then send 50 concurrent
requests and watch `npx wrangler tail asnexa` for "promise was created by a
request that has since ended". On a Next upgrade before then, regenerate the
patch for the new version (the guard fails until you do).

## Future routes (documented only, not linked from phase 1)

`/services/[slug]`, `/industries/[slug]`, `/technology`, `/about`, `/contact`, `/privacy-policy`.
Every content record already carries a `futureRoute`. When a route ships: create the page, switch the homepage links from anchors to the route, and add it to `publishedRoutes` in `src/app/sitemap.ts`. Don't publish empty or placeholder pages.

## SEO / GEO / AEO

- Primary copy and links are server-rendered HTML; nothing depends on canvas or client JS.
- Metadata, Open Graph + Twitter card, generated OG image, icons.
- `Organization` JSON-LD with verified fields only (name, description, areaServed; url/logo once the domain is set). No LocalBusiness, no address, no invented properties.
- Sitemap lists only real routes and stays empty until `NEXT_PUBLIC_SITE_URL` is set.
- Preview deployments are `noindex` + `Disallow: /` by default. **Before release:** set the env vars above on production only, then check `/robots.txt`, `/sitemap.xml` and the page `<meta name="robots">`.

## Verification (run on 2026-11-28)

Production build (`next build`): `/` prerendered static, TypeScript and ESLint clean. Scripted Playwright checks against the running app:

- Mega menu: Enter opens, Escape closes and returns focus to the trigger, ArrowDown focuses first link, outside click closes, links reach `#industry-*`, and tech links open their `<details>`.
- Mobile drawer (375px): opens as a modal with focus inside; Escape closes and returns focus to the burger; links close the drawer, scroll to the target and release the scroll lock.
- Demos: voice run completes with "No call was placed"; CRM pauses for review, and approval shows "nothing saved"; RAG step-through shows citation; reset works; Ask AsNexa answer preselects a service in the brief.
- Brief: validation message on short goal; summary generated; focus moves to summary.
- Reduced motion: no canvas mounts, `data-motion="off"`, toggle offers "Play motion"; opting in mounts the scene.
- No WebGL: static still + "Static view: WebGL unavailable" note, no canvas.
- No horizontal page overflow at 375, 768, 1440px. No console errors in production.

Screenshots: `docs/screenshots/` (desktop 1440 hero/full/demo/menu, 375 hero/full/drawer, 768 reduced-motion, no-WebGL). Core Web Vitals targets (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1) have **not** been measured in the field yet; run Lighthouse/PageSpeed on the deployed URL.

## Inputs still needed

1. Approved KSOR description (the card currently says "Ask us about KSOR. A full description is on its way.").
2. Contact endpoint or calendar link for the brief, plus any public contact details.
3. Approved privacy policy URL.
4. Production domain (for canonical, sitemap, OG and Organization URL) and verified social profiles (`sameAs`).
5. Verified service-area details beyond "remote collaboration with US/CA/UK teams".
6. Usage-rights confirmation for the office image, and confirmation of the 7 proposed industries.
7. Optional: Unsplash API key (server-side env only) if you want photo industry cards. See `docs/ASSETS.md`.
