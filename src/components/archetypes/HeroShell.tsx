import { Button } from "@/components/kit/Button";
import { SplitText } from "@/components/kit/SplitText";
import { HeroCarousel } from "@/components/hero/HeroCarousel";
import { heroSlides } from "@/components/hero/slides";
import type { HeroShape } from "@/content/hero";
import type { HeroContent } from "./types";

/**
 * The parts every hero shares: eyebrow, split-reveal headline, lead, buttons
 * and proof chips. Archetypes compose this with their own layout and artwork
 * so the type scale and entrance timing are identical across all six.
 */
export function HeroCopy({
  hero,
  align = "left",
  headingId = "hero-h",
  headingAs: Heading = "h1",
  titleClassName = "text-d1",
}: {
  hero: HeroContent;
  align?: "left" | "center";
  /** Unique per page. Archetypes pass it through from `idPrefix`. */
  headingId?: string;
  /** Drop to h2 when the hero is not the page's own top-level heading. */
  headingAs?: "h1" | "h2";
  /** Type size for the headline. A split hero with artwork beside it needs less than d1. */
  titleClassName?: string;
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p data-hero-in className="font-mono text-eyebrow font-medium uppercase text-accent-soft">
        {hero.eyebrow}
      </p>
      <Heading
        id={headingId}
        data-hero-in
        data-split
        className={`mt-5 font-display ${titleClassName} font-medium text-balance text-text`}
      >
        <SplitText lines={hero.titleLines} />
        {hero.accentLine && (
          <span className="split-line">
            <span className="accent-text">{hero.accentLine}</span>
          </span>
        )}
      </Heading>
      <p
        data-hero-in
        className={`mt-6 text-lg leading-relaxed text-pretty text-muted sm:text-xl ${centered ? "mx-auto max-w-2xl" : "max-w-xl"}`}
      >
        {hero.lead}
      </p>
      <div
        data-hero-in
        className={`mt-9 flex flex-wrap items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        <Button href={hero.primary.href} size="lg" magnetic>
          {hero.primary.label}
        </Button>
        {hero.secondary && (
          <Button href={hero.secondary.href} variant="secondary" size="lg">
            {hero.secondary.label}
          </Button>
        )}
      </div>
      {hero.chips && hero.chips.length > 0 && (
        <ul
          data-hero-in
          className={`mt-8 flex flex-wrap gap-2 ${centered ? "justify-center" : ""}`}
          aria-label="At a glance"
        >
          {hero.chips.map((c) => (
            <li key={c} className="lglass-thin rounded-full px-4 py-1.5 text-sm text-muted">
              {c}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Shared hero backdrop: a hairline grid and a soft noise layer, on flat --bg. */
export function HeroBackdrop({ grid = true }: { grid?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {grid && <div className="field-grid absolute inset-0" />}
      <div className="field-noise absolute inset-0 opacity-50" />
    </div>
  );
}

/**
 * The hero every page leads with.
 *
 * With `hero.media` set — which every real page sets — this is the shared
 * carousel hero: a full-bleed photo background, defocused and pushing in,
 * that advances every five seconds; copy on a flat scrim panel to the left;
 * and a glass box holding one sharp photograph to the right, cropped to this
 * page's archetype shape. The archetype then
 * owns everything BELOW the hero, which is what keeps thirty-odd data-driven
 * pages from reading as one template.
 *
 * Without `media` it falls back to the pre-carousel hero (backdrop + copy),
 * so the six /design-system demos still render standalone.
 */
export function HeroSection({
  hero,
  shape,
  headingId = "hero-h",
  headingAs = "h1",
  align = "left",
  grid = true,
}: {
  hero: HeroContent;
  /** Overrides `hero.media.shape`; archetypes pass their own crop. */
  shape?: HeroShape;
  headingId?: string;
  headingAs?: "h1" | "h2";
  align?: "left" | "center";
  grid?: boolean;
}) {
  const media = hero.media;
  const slides = media ? heroSlides(media.slides) : [];

  if (!media || slides.length === 0) {
    return (
      <section
        aria-labelledby={headingId}
        className="relative isolate overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24"
      >
        <HeroBackdrop grid={grid} />
        <div className="shell">
          <HeroCopy hero={hero} align={align} headingId={headingId} headingAs={headingAs} />
        </div>
      </section>
    );
  }

  return (
    <HeroCarousel
      slides={slides}
      eyebrow={hero.eyebrow}
      titleLines={hero.titleLines}
      accentLine={hero.accentLine}
      description={hero.lead}
      ctas={[hero.primary, ...(hero.secondary ? [hero.secondary] : [])]}
      chips={media.chips}
      shape={shape ?? media.shape}
      headingId={headingId}
      headingAs={headingAs}
    />
  );
}
