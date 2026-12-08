# ASNEXA design system — foundation

Live reference: **`/design-system`** (noindex, excluded from the sitemap).
Everything on that page is the production code, not a mock-up — including the
theme toggle at the top, which is the same component the navigation uses.

## What this is

**One design system, two themes (light/dark), all components token-driven.**
Six layout archetypes keep pages from looking alike, and a content model makes
a page a typed object rather than a new file of markup. The target is 30+ pages
out of six templates.

A component never names a colour. It names a **role** — `bg-surface`,
`text-muted`, `border-line` — and the role resolves against whichever theme is
active. That single rule is what makes light and dark the same code rather than
two codebases.

## Where things live

```
src/app/globals.css            semantic tokens (light + dark), the dark variant,
                               glass materials, the five clip-path techniques,
                               motion utilities
src/components/kit/            the UI kit (one import: @/components/kit)
src/components/kit/ThemeProvider.tsx   next-themes wiring
src/components/kit/ThemeToggle.tsx     the three-state control
src/components/archetypes/     layout templates A–F + shared hero shell
src/content/ds/kit-types.ts    the content model every page is written against
src/content/ds/navigation.ts   the site map (nav, footer, related links)
src/content/pages/*.ts         one typed content object per page
scripts/contrast-check.mjs     the WCAG AA gate over the token pairs
src/app/design-system/         the live reference page
```

## Themes

Tokens are declared twice — once on `:root` (light) and once on
`[data-theme="dark"]` — and exposed to Tailwind through `@theme inline`, which
keeps the `var()` reference inside the generated utility. That is what makes
`text-muted` follow the active theme instead of baking in today's value.

| Role | Token | Utility | Light | Dark |
| --- | --- | --- | --- | --- |
| Page base | `--bg` | `bg-bg` | `#FAF8FF` | `#060B1A` |
| Raised band | `--surface` | `bg-surface` | `#F3EEFC` | `#0A1226` |
| Opaque panel | `--panel` | `bg-panel` | `#FFFFFF` | `#121C3C` |
| Primary type | `--text` | `text-text` | `#191230` | `#F7F3EC` |
| Body copy | `--muted` | `text-muted` | `#453C60` | `#D9D4CC` |
| Metadata | `--faint` | `text-faint` | `#5D5478` | `#A6A2A0` |
| Accent 1 | `--accent` | `text-accent` | `#07687F` | `#3FE0FF` |
| Accent 1, legible | `--accent-soft` | `text-accent-soft` | `#055363` | `#9EF0FF` |
| Accent 2 | `--accent-2` | `text-accent-2` | `#5A33D6` | `#8A6CFF` |
| Type on accent | `--on-accent` | `text-on-accent` | `#FFFFFF` | `#060B1A` |
| Hairline | `--border` | `border-line` | ink @ 12% | white @ 10% |
| Emphasised border | `--border-strong` | `border-line-strong` | ink @ 22% | white @ 20% |
| Lift layer | `--raise` / `--raise-2` | `bg-raise` / `bg-raise-2` | ink @ 4% / 8% | white @ 5% / 9% |
| Validation | `--danger` | `text-danger` | `#A4221A` | `#FFA49A` |
| "Sample data" notice | `--notice` | `text-notice` | `#7D5300` | `#FFD48A` |

Plus the material and field tokens: `--glass-bg`, `--glass-bg-thin`,
`--glass-border-flat`, `--glass-inset`, `--shadow-glass`, `--shadow-lift`,
`--shadow-accent`, `--grid-line`, `--noise`, `--scrim`, `--scrim-strong`,
`--photo-wash`, and `--three-*` for the WebGL scene.

### No gradients

**Every surface in this system is a solid token colour.** There is no
`linear-gradient`, `radial-gradient` or `conic-gradient` anywhere in the CSS,
no `bg-gradient-*` / `from-` / `via-` / `to-` utility, no gradient clipped to
text, and no `<linearGradient>` in an SVG. Depth comes from surface steps,
hairlines, blur and shadow instead. `npm run no-gradients` fails the build on
any of them.

Three consequences worth knowing:

- **Glass** is a backdrop blur, one translucent fill (`--glass-bg`) and a 1px
  border (`--glass-border-flat`). No specular ring, no sheen.
- **Type over a photograph** sits on a flat scrim, never an overlay ramp.
  `--scrim` is the decorative veil; anything carrying text uses
  `--scrim-strong`, which `npm run contrast` checks against the worst case (the
  veil composited over a pure-white photo).
- **The accent** is a single colour. `.accent-text` sets `color`, so the text
  stays selectable and legible under forced colours.

Display type is Fraunces, body is Manrope, eyebrows and figures are JetBrains
Mono. Display sizes (`text-d1`, `text-d2`, `text-d3`) are fluid `clamp()`
values, correct at 360px and 1920px without breakpoint overrides.

### How the switch works

- `ThemeProvider` (next-themes) writes `data-theme` on `<html>` **before first
  paint**, so there is no flash. That is why `<html>` carries
  `suppressHydrationWarning` — the attribute legitimately differs between the
  server HTML and the first client render.
- Default is `system`. The toggle is three-state (system / light / dark),
  because a two-way switch gives a visitor no way back to their OS preference.
  The choice persists in `localStorage`.
- Tailwind v4 has no `darkMode` key in a JS config. The variant is declared in
  CSS: `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *))`.
  Use `dark:` only for the rare case a token cannot express — the logo-strip
  invert is the one current example.
- Surfaces and type cross-fade on a switch via a rule in `@layer base`, so
  every component's own `transition-*` utility still wins.
- The WebGL scene reads the `--three-*` tokens and **lerps** to the new palette
  over ~0.5s inside the existing render loop. The Canvas is never remounted, so
  there is no context loss and no flicker.
- Phase-one pages that have not been migrated pin themselves with
  `.theme-light` (services) or `.theme-dark` (enterprise AI, industry detail),
  so the toggle cannot half-apply to them.

### Contrast

```bash
npm run contrast      # node scripts/contrast-check.mjs
```

Parses the two token blocks out of `globals.css` and asserts every
type-on-surface pair against WCAG AA (4.5:1 body, 3:1 non-text) in **both**
themes. It exits non-zero on a failure. Add a pair to it whenever a component
starts painting type on a new surface.

## Page composition

```tsx
<div className="theme-root min-h-dvh">
  <SvgDefs />          {/* once per page, before any glass or clipped figure */}
  <GlassNav />         {/* carries the theme toggle */}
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

`.theme-root` paints the page surface from tokens. It replaces the old
`.theme-navy`, which hard-coded the dark palette.

## The hero

**Every page leads with the same hero**, `<HeroSection>`
(`src/components/archetypes/HeroShell.tsx`), which renders
`<HeroCarousel>`:

- **Background** — a full-bleed photo carousel. One slide per 10s, crossfaded
  on opacity alone, under one flat `--scrim`. It pauses on hover, on keyboard
  focus anywhere inside the hero, and whenever the tab is hidden; with motion
  off it never advances and only the first photo is ever mounted. The controls
  are `aria-live="off"` — a background photo changing should not interrupt a
  screen reader — and each dot is a real button naming its slide.
- **Left** — eyebrow, headline, description and two CTAs on a flat
  `--scrim-strong` panel, which is what clears AA over an arbitrary photo.
- **Right** — a glass box holding a three-image mosaic that advances with the
  background, plus stat chips. It stacks under the copy below 768px, with no
  float or `shape-outside` involved.

Slides come from `src/content/hero.ts` as *photo manifest keys*, never URLs.
An unresolved key is dropped rather than rendering a hole, so a half-synced
manifest still ships. The first slide uses `preload` (Next 16 deprecates
`priority`); the rest are lazy and mount one step ahead of being shown.

**Each archetype crops the right-hand box differently** — A angled, B
rounded-bento, C cinematic, D arch, E tall editorial, F notched — so
neighbouring pages never repeat a silhouette. Detail pages (`/services/[slug]`,
`/industries/[slug]`) share one template and so cannot take a crop from an
archetype; theirs is derived from the item's index in its own list, which
guarantees adjacent slugs differ. All six collapse to a plain rounded
rectangle below 768px.

## Orbit

`<Orbit>` (`src/components/sections/Orbit.tsx`) sits immediately below the
homepage hero: two concentric rings turning in opposite directions, services
inside and industries outside, with the ASNEXA mark at the centre. Both rings
are built from `content/services.ts` and `content/industries.ts`, so adding a
service adds a node.

The rotation is CSS, not a per-frame loop: each ring spins one way and its
nodes counter-spin over the same duration, which keeps every label upright for
free. ScrollTrigger only scrubs `--orbit-speed` and `--orbit-scale`. Three ways
out: hover or focus pauses both rings; motion off renders two plain lists
instead; below 768px it becomes a Services / Industries tab pair. Every node is
a real `<a>`, so it is tabbable with a visible focus ring and a complete
accessible name even where the visible label is clipped.

## Layout archetypes

Archetypes now own everything **below** the hero; the hero itself is shared.

| | Archetype | Hero crop | Clip-path | Use for | Built |
| --- | --- | --- | --- | --- | --- |
| A | Sticky scroll story | angled | 1 | Service pages explaining a sequence | `/contact` |
| B | Bento grid | rounded-bento | 3 | Overview pages with many peer entry points | `/work`, `/company/careers` |
| C | Horizontal scroll showcase | — (no hero) | 2 | Case snapshots, capability tours | homepage industries rail |
| D | Flagship | arch | — | Flagship pages only | `/`, `/services/enterprise-ai` |
| E | Editorial reading column | tall editorial | 4 + 5 | Insights, points of view, governance | `/company/about` |
| F | Pinned timeline | notched | 2 | Process and methodology pages | `/insights` |

**Rule: no two neighbouring pages in the navigation share an archetype.**
Archetype D is reserved for the homepage and the top-level enterprise AI page.

D used to open on a full-bleed WebGL scene. That moved out when the photo
carousel became the hero on every page — two competing pieces of artwork in one
viewport is one too many, and on the homepage the Orbit section directly below
is already the page's moving diagram. `GlassVisual` is unchanged and still
demonstrated on `/design-system`.

`/work` and `/company/careers` are both archetype B. They sit in different
navigation groups and are not adjacent, so the rule holds; they are
differentiated by their tile mix and by using different clip-path techniques in
the sections below the hero.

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

> **Do not put a `max-width` on a block that sits beside one of these floats.**
> A block's max-width is measured from its container's edge, not from the
> float's, so capping the measure squeezes the copy into a ribbon. Let the
> float set the measure.

## Motion

`MotionProvider` is the only place GSAP is registered. Sections stay server
components and declare motion with data attributes:

`data-hero-in`, `data-split`, `data-reveal`, `data-stagger`/`-item`,
`data-count`/`-suffix`/`-prefix`, `data-parallax`, `data-float`,
`data-magnetic`, `data-glass`, `data-hscroll`, `data-pin`/`-target`.

Rules:

- Nothing animates unless the visitor's motion preference is on, which is off
  by default under `prefers-reduced-motion` or a data-saver connection.
- GSAP animations are theme-independent: they move and fade, and never set a
  colour. Anything coloured comes from a token.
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
- a `Testimonial` must carry a `status`; `"placeholder"` renders a visible
  "example wording" badge, so placeholder copy cannot quietly read as a quote
- a `CaseSnapshot` must carry a `basis`, rendered on the card — which for an
  illustrative scenario means saying so on the card itself
- an `Article` and a `Role` carry a `status` that decides whether the card is a
  link at all, so a planned page can be listed without linking into a 404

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
node --env-file=.dev.vars scripts/unsplash-sync.mjs
```

Every photo goes through `<KitImage>`, which applies the token-driven photo
wash (`--photo-wash`, one flat semi-opaque veil in both themes), the
dominant-colour placeholder and a solid panel fallback for an unresolved key,
so a missing photo can never render as a broken image. Pass `fill` (not `className="absolute inset-0"`) when the image should
stretch to a positioned ancestor.

Do not pass `credit` on a clipped figure: the overlay sits bottom-right, which
is the corner `.shape-poly` removes. Render the attribution under the section
instead.

## Next steps

1. Migrate the remaining phase-one light pages (`/services`,
   `/services/[slug]`, `/industries/[slug]`) off `.theme-light` and onto the
   kit, so the whole site answers the toggle.
2. Build the routes still marked `ready: false` in
   `src/content/ds/navigation.ts`, keeping the no-neighbouring-duplicates rule.
3. Flip each route's `ready` flag as its page lands, and add it to
   `src/app/sitemap.ts`.
4. Replace each illustrative case snapshot on `/work` with a client-approved
   one as approvals come in, and publish the `/insights` articles currently
   marked `drafting`.

**All future pages — services, industries, everything else — follow the same
token rule: name the role, never the hue.**
