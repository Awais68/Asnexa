import { Button } from "@/components/kit/Button";
import { SplitText } from "@/components/kit/SplitText";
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
}: {
  hero: HeroContent;
  align?: "left" | "center";
  /** Unique per page. Archetypes pass it through from `idPrefix`. */
  headingId?: string;
  /** Drop to h2 when the hero is not the page's own top-level heading. */
  headingAs?: "h1" | "h2";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p data-hero-in className="font-mono text-eyebrow font-medium uppercase text-cyan-soft">
        {hero.eyebrow}
      </p>
      <Heading
        id={headingId}
        data-hero-in
        data-split
        className="mt-5 font-display text-d1 font-medium text-balance text-cream"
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
        className={`mt-6 text-lg leading-relaxed text-pretty text-cream-2 sm:text-xl ${centered ? "mx-auto max-w-2xl" : "max-w-xl"}`}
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
            <li key={c} className="lglass-thin rounded-full px-4 py-1.5 text-sm text-cream-2">
              {c}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Shared hero backdrop: aurora wash, hairline grid and a soft noise layer. */
export function HeroBackdrop({ grid = true }: { grid?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="navy-aurora absolute inset-0" />
      {grid && <div className="navy-grid absolute inset-0" />}
      <div className="navy-noise absolute inset-0 opacity-50" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy to-transparent" />
    </div>
  );
}
