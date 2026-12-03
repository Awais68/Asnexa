import { Timeline } from "@/components/kit/Timeline";
import { Button } from "@/components/kit/Button";
import { SplitText } from "@/components/kit/SplitText";
import { KitImage } from "@/components/kit/KitImage";
import type { ArchetypeFProps } from "./types";

/**
 * Archetype F — pinned timeline / process hero.
 *
 * The statement column is held with CSS `position: sticky` (desktop) while the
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
    <section aria-labelledby={hid} className="relative isolate overflow-hidden py-16 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="navy-aurora absolute inset-0 opacity-80" />
        <div className="navy-grid absolute inset-0" />
      </div>

      <div className="shell grid gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flow-root">
            {hero.image && (
              <KitImage
                slot={hero.image}
                sizes="(min-width: 768px) 24rem, 100vw"
                priority
                className="shape-poly"
              />
            )}
            <p data-hero-in className="font-mono text-eyebrow font-medium uppercase text-cyan-soft">
              {hero.eyebrow}
            </p>
            <Heading
              id={hid}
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
            <p data-hero-in className="mt-6 leading-relaxed text-pretty text-cream-2">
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
  );
}
