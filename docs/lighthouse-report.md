# Lighthouse performance report

Run: 2026-12-12, localhost:3000 (Next.js production build), Lighthouse 13.8.0,
headless Chrome, mobile emulation.

**Note:** INP (Interaction to Next Paint) is not measurable in Lighthouse lab
mode — it requires real user interaction data (CrUX / web-vitals). TBT (Total
Blocking Time) is the lab proxy.

## Results

| Page | Score | LCP | CLS | TBT |
|---|---|---|---|---|
| `/` (home) | 0.73 | 2 246 ms | 0.007 | 1 218 ms |
| `/contact` | 0.47 | 18 985 ms | 0 | 2 105 ms |
| `/services/ai-voice-agents` | 0.77 | 1 684 ms | 0 | 1 003 ms |
| `/services/rag-chatbots` | 0.81 | 1 532 ms | 0 | 764 ms |
| `/industries/healthcare` | 0.63 | 3 633 ms | 0 | 1 515 ms |
| `/blog` | 0.59 | 3 414 ms | 0 | 4 708 ms |

## Already applied (no action needed)

- **Hero image priority**: the home hero `<img>` already has
  `fetchpriority="high"` and `loading="eager"`.
- **font-display: swap**: all three font families (Source Serif 4, Inter,
  JetBrains Mono) load with `display: "swap"` in `layout.tsx`.
- **CLS**: near-zero across all pages.

## Observations

- **/contact LCP (18 985 ms)**: extremely high — likely a large above-the-fold
  image or a slow server-rendered component (the brief builder). Needs
  investigation: could be a Mapbox / calendar embed, or a large unoptimised
  image.
- **/blog TBT (4 708 ms)**: very high blocking time. The blog page imports and
  renders cards for external blog posts; heavy JS bundles from animation
  libraries or Markdown processing may be the cause.
- **TBT across all pages (764–4 708 ms)**: the main performance bottleneck.
  Motion/react (Framer Motion), Three.js scenes, and the GlassNav contribute.
  Not an easy fix — would require code-splitting, lazy loading heavy
  components, or removing animations on initial load.
- **/industries/healthcare LCP (3 633 ms)**: the page has many full-width
  images. Consider lazy-loading below-the-fold images and using the Next.js
  `<Image>` component with `sizes` for responsive delivery.

## Recommendations (easy wins only)

1. **Investigate /contact LCP**: profile the page to find what takes 19 s.
   Likely candidate: a third-party embed or large image without priority.
2. **Lazy-load Three.js scenes**: wrap `<SceneGate>` / `<HeroVisual>` in
   `dynamic(() => import(...), { ssr: false })` to reduce initial JS.
3. **Code-split motion**: consider `React.lazy` for `MotionProvider` on pages
   that do not need animation above the fold.
4. No font-display or image-priority fixes needed — both are already optimal.
