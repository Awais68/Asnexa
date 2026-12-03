# ASNEXA design system — foundation

Live reference: **`/design-system`** (noindex, excluded from the sitemap).
Everything on that page is the production code, not a mock-up.

## What this is

One theme for every page, six layout archetypes to keep pages from looking
alike, and a content model that makes a page a typed object rather than a new
file of markup. The target is 30+ pages out of six templates.

This layer is **additive**. The phase-one light pages (`/`, `/services`,
`/services/[slug]`, `/industries/[slug]`) are untouched and still render in the
original lavender theme; the dark theme applies only inside `.theme-navy`.

## Where things live

```
src/app/globals.css          @theme tokens, .theme-navy scope, glass materials,
                             the five clip-path techniques, motion utilities
src/components/kit/          the UI kit (one import: @/components/kit)
src/components/archetypes/   layout templates A–F + shared hero shell
src/content/ds/kit-types.ts  the content model every page is written against
src/content/ds/navigation.ts the site map (nav, footer, related links)
src/content/ds/demo.ts       reference copy used by /design-system
src/app/design-system/       the live reference page
```

## Theme

| Role | Token | Value |
| --- | --- | --- |
| Page base | `navy` | `#060B1A` |
| Raised band | `navy-2` | `#0A1226` |
| Panel | `navy-3` | `#121C3C` |
| Accent stop 1 | `cyan` | `#3FE0FF` |
| Accent stop 2 | `iris` | `#7C5CFF` |
| Text | `cream` | `#F7F3EC` |
| Body copy | `cream-2` | `#D9D4CC` |
| Metadata | `cream-3` | `#A6A2A0` |

Display type is Fraunces, body is Manrope, eyebrows and figures are JetBrains
Mono — all three already loaded in the root layout. Display sizes (`text-d1`,
`text-d2`, `text-d3`) are fluid `clamp()` values, so they are correct at 360px
and 1920px without breakpoint overrides.

The accent is **one gradient**, used sparingly: eyebrows, figures, one primary
button per section, one clause per heading.

## Page composition

```tsx
<div className="theme-navy">
  <SvgDefs />          {/* once per page, before any glass or clipped figure */}
  <GlassNav />
  <MotionProvider>     {/* one per page: owns GSAP, ScrollTrigger and Lenis */}
    <main id="main" tabIndex={-1}>
      <ArchetypeD hero={…} />      {/* 1  hero                 */}
      <Section>…</Section>         {/* 2  stats strip           */}
      …                            {/* 3–11 per the page spec   */}
      <Faq items={…} />            {/* with <FaqJsonLd />       */}
      <CTABand … />                {/* 12 closing CTA           */}
    </main>
  </MotionProvider>
  <SiteFooter />
</div>
```

Standard service / industry page: hero, stats, overview, 7 challenges,
6–8 capabilities, 5–7 phases, integrations, use case, governance, FAQ,
related pages, CTA band.

## Layout archetypes

| | Archetype | Clip-path | Use for |
| --- | --- | --- | --- |
| A | Split hero + sticky scroll story | 1 | Service pages explaining a sequence |
| B | Bento grid hero | 3 | Overview and platform pages |
| C | Horizontal scroll showcase | 2 | Case snapshots, capability tours |
| D | Full-bleed 3D scene hero | — | Flagship pages only |
| E | Editorial / magazine hero | 4 + 5 | Insights, points of view, governance |
| F | Pinned timeline / process hero | 2 | Process and methodology pages |

**Rule: no two neighbouring pages in the navigation share an archetype.**
Archetype D is reserved for the homepage and the top-level enterprise AI page —
only one WebGL scene should exist in any navigation path.

## Clip-path techniques

All five are decorative and apply to the floated figure, never to a container
of body text. Each sits inside `@supports (shape-outside: circle(50%))` and is
switched off below 768px, where the figure returns to normal flow.

1. `.shape-circle` — `circle(50%)` float, `shape-margin: 10px`
2. `.shape-poly` — matching `polygon()` for `clip-path` and `shape-outside`
3. `.shape-cutout` / `.shape-notch` — inverted (evenodd) and notched panels
4. `.shape-quote-l` + `.shape-quote-r` — two floats squeezing a pull-quote
5. `.shape-organic` — external SVG `shape-outside` + inline `#ds-organic` clip

Use one or two per page, and a different mix from the page's neighbours.

## Motion

`MotionProvider` is the only place GSAP is registered. Sections stay server
components and declare motion with data attributes:

`data-hero-in`, `data-split`, `data-reveal`, `data-stagger`/`-item`,
`data-count`/`-suffix`/`-prefix`, `data-parallax`, `data-float`,
`data-magnetic`, `data-glass`, `data-hscroll`, `data-pin`/`-target`.

Rules:

- Nothing animates unless the visitor's motion preference is on, which is off
  by default under `prefers-reduced-motion` or a data-saver connection.
- A sticky column uses **CSS `position: sticky`**, not `data-pin`. CSS sticky is
  bounded by its own parent, needs no JavaScript and survives motion being off.
  `data-pin` exists for the rare case where the element must outlive its
  container.
- The WebGL scene mounts after idle, only with WebGL available and motion on,
  renders at DPR ≤ 1.5, and pauses offscreen or when the tab is hidden. A CSS
  orb renders first so the LCP element is never blocked on it.
- The footer carries a visible pause control (WCAG 2.2.2).

## Content and claims

Pages are data. Each page object is typed in `src/content/ds/kit-types.ts`, and
the types enforce the rules that are easy to forget:

- a `Stat` must carry a `note` — a bare number is not a claim we can stand behind
- a `Challenge` must carry both `body` and `answer` — no empty descriptions
- an `ImageSlot` must carry `alt` — pass `""` only for genuinely decorative art

Claims that cannot be independently verified (100%, 24/7, uptime, headcount)
are phrased as design intent — "by design", "targeted", "agreed per
engagement" — or dropped. Figures live in content files so they are editable in
one place.

## Images

Photos are resolved at authoring time by `scripts/unsplash-sync.mjs` into
`src/content/photos.json` and served from Unsplash's image CDN with
attribution, so no Unsplash API call happens while serving a page. Add a slot
to `scripts/unsplash-queries.json` and re-run the script:

```bash
node --env-file=.env scripts/unsplash-sync.mjs
```

Every photo goes through `<KitImage>`, which applies the dark duotone, the
dominant-colour placeholder and a deliberate gradient fallback for an
unresolved key — so a missing photo can never render as a broken image. Pass
`fill` (not `className="absolute inset-0"`) when the image should stretch to a
positioned ancestor.

## Next steps

1. Assign an archetype to each planned route in `src/content/ds/navigation.ts`
   (keep the no-neighbouring-duplicates rule).
2. Write the page content objects in `src/content/` against the kit types.
3. Flip each route's `ready` flag as its page lands, and add it to
   `src/app/sitemap.ts`.
4. Decide whether the existing light pages migrate to `.theme-navy` or stay —
   today the site has two themes, which is the one open question this
   foundation does not answer on its own.
