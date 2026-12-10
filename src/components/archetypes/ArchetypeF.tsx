import { Timeline } from "@/components/kit/Timeline";
import { Button } from "@/components/kit/Button";
import { KitImage } from "@/components/kit/KitImage";
import type { ArchetypeFProps } from "./types";
import { HeroSection } from "./HeroShell";
import { titleCase } from "@/lib/title-case";

/**
 * Archetype F — shared carousel hero + pinned timeline.
 *
 * The hero is the site-wide HeroSection, cropped to F's notched box. Below it
 * the statement column is held with CSS `position: sticky` (desktop) while the
 * numbered phases scroll past it. No JavaScript is involved, so the effect
 * cannot overrun its section, and the layout is identical with motion off.
 *
 * Clip-path technique 2: the angled figure in the pinned column uses matching
 * polygon() values for clip-path and shape-outside with a 14px shape-margin,
 * so the statement wraps to its diagonal.
 */
export function ArchetypeF({
  hero,
  phases,
  idPrefix = "",
  headingAs: Heading = "h1",
}: ArchetypeFProps & { idPrefix?: string; headingAs?: "h1" | "h2" }) {
  const hid = `${idPrefix}hero-h`;
  return (
    <>
    <HeroSection hero={hero} shape="notched" headingId={hid} headingAs={Heading} />

    <section aria-labelledby={`${idPrefix}process-h`} className="relative isolate overflow-hidden py-16 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="field-grid absolute inset-0" />
      </div>

      <div className="shell grid gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flow-root">
            {/* The heading sits ABOVE the float and the figure after it, so the
                headline gets the full column width and only the lead wraps to
                the diagonal. Floating the figure first would squeeze a display
                headline into one word per line in a column this narrow. */}
            <h2
              id={`${idPrefix}process-h`}
              data-reveal
              className="font-display text-d2 font-medium text-balance text-text"
            >
              {titleCase(hero.eyebrow)}
            </h2>
            {hero.image && (
              <KitImage
                slot={hero.image}
                sizes="(min-width: 768px) 20rem, 100vw"
                priority
                className="shape-poly shape-poly-narrow mt-7"
              />
            )}
            <p data-hero-in className="mt-6 leading-relaxed text-pretty text-muted">
              {hero.lead}
            </p>
          </div>
          <div data-hero-in className="mt-8 flex flex-wrap gap-3">
            <Button href={hero.primary.href} magnetic>
              {hero.primary.label}
            </Button>
            {hero.secondary && (
              <Button href={hero.secondary.href} variant="ghost">
                {hero.secondary.label}
              </Button>
            )}
          </div>
        </div>

        <Timeline phases={phases} label="Delivery phases" variant="rail" />
      </div>
    </section>
    </>
  );
}
