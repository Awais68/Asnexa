import { KitImage } from "@/components/kit/KitImage";
import { SplitText } from "@/components/kit/SplitText";
import { Button } from "@/components/kit/Button";
import type { ArchetypeEProps } from "./types";

/**
 * Archetype E — editorial / magazine hero.
 *
 * A measure-constrained reading column: oversized serif headline, drop-cap
 * opening, an organic floated figure and a pull-quote squeezed from both
 * sides. The widest the prose ever gets is ~68 characters.
 *
 * Clip-path techniques 4 and 5:
 *   4  two opposing floats (`.shape-quote-l` / `.shape-quote-r`) with
 *      polygon() shape-outside, so the quote is pinched in the middle
 *   5  `.shape-organic` — external SVG shape-outside plus the inline
 *      #ds-organic clipPath
 * Both collapse to normal flow below 768px, and both are inside @supports
 * (shape-outside: circle(50%)) so unsupporting browsers get a clean stack.
 * Neither float is ever applied to a text container itself — only to the
 * decorative figures the text flows around.
 */
export function ArchetypeE({
  hero,
  body,
  quote,
  figure,
  idPrefix = "",
  headingAs: Heading = "h1",
}: ArchetypeEProps & { idPrefix?: string; headingAs?: "h1" | "h2" }) {
  const hid = `${idPrefix}hero-h`;
  return (
    <article aria-labelledby={hid} className="relative isolate overflow-hidden pb-20 pt-16 sm:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="navy-aurora absolute inset-0 opacity-70" />
        <div className="navy-noise absolute inset-0 opacity-40" />
      </div>

      <header className="shell">
        <p data-hero-in className="font-mono text-eyebrow font-medium uppercase text-cyan-soft">
          {hero.eyebrow}
        </p>
        <Heading
          id={hid}
          data-hero-in
          data-split
          className="mt-6 max-w-5xl font-display text-d1 font-medium text-balance text-cream"
        >
          <SplitText lines={hero.titleLines} />
          {hero.accentLine && (
            <span className="split-line">
              <span className="accent-text">{hero.accentLine}</span>
            </span>
          )}
        </Heading>
        <div aria-hidden="true" className="accent-rule mt-10" />
      </header>

      <div className="shell mt-12">
        <div className="flow-root">
          {figure && (
            <figure className="shape-organic">
              <div className="shape-organic__clip">
                <KitImage slot={figure} sizes="(min-width: 768px) 44vw, 100vw" priority fill />
              </div>
            </figure>
          )}

          <p data-reveal className="max-w-[62ch] text-xl leading-relaxed text-cream">
            <span className="float-left mr-3 mt-1 font-display text-[4.5rem] font-semibold leading-[0.72] accent-text">
              {hero.lead.charAt(0)}
            </span>
            {hero.lead.slice(1)}
          </p>

          {body.map((para, i) => (
            <p key={i} data-reveal className="mt-6 max-w-[68ch] leading-relaxed text-cream-2">
              {para}
            </p>
          ))}
        </div>
      </div>

      {quote && (
        <div className="shell mt-14">
          <div className="flow-root">
            <div aria-hidden="true" className="shape-quote-l lglass" />
            <div aria-hidden="true" className="shape-quote-r lglass" />
            <blockquote data-reveal className="text-center">
              <p className="mx-auto font-display text-d3 font-medium text-balance text-cream">“{quote.text}”</p>
              {quote.attribution && (
                <footer className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-cream-3">
                  {quote.attribution}
                </footer>
              )}
            </blockquote>
          </div>
        </div>
      )}

      <div className="shell mt-14 flex flex-wrap gap-3">
        <Button href={hero.primary.href} size="lg" magnetic>
          {hero.primary.label}
        </Button>
        {hero.secondary && (
          <Button href={hero.secondary.href} variant="ghost">
            {hero.secondary.label}
          </Button>
        )}
      </div>
    </article>
  );
}
