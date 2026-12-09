import { Quote, Star } from "lucide-react";
import { clientReviews, clientsSay } from "@/content/pages/clients";
import { GlassCard, Section } from "@/components/kit";

/**
 * Per-card "shining" tints. Each is a soft colored light bloomed behind the
 * glass, so the row reads as a set of jewel-toned glass panels rather than one
 * flat grid. Kept low-opacity and placed in the corners so the quote stays the
 * most legible thing on the card.
 */
const CARD_GLOWS = [
  { a: "rgba(124,92,255,0.55)", b: "rgba(59,224,255,0.30)" }, // violet / cyan
  { a: "rgba(59,224,255,0.50)", b: "rgba(94,234,212,0.30)" }, // cyan / teal
  { a: "rgba(236,72,153,0.48)", b: "rgba(124,92,255,0.30)" }, // pink / violet
  { a: "rgba(94,234,212,0.50)", b: "rgba(129,140,248,0.30)" }, // teal / indigo
  { a: "rgba(251,146,60,0.48)", b: "rgba(236,72,153,0.28)" }, // amber / pink
  { a: "rgba(129,140,248,0.55)", b: "rgba(59,224,255,0.28)" }, // indigo / cyan
] as const;

/**
 * Real client reviews, on the kit's own material.
 *
 * Kept separate from <Proof>, which carries clearly-labelled example wording
 * and must keep that label. These are verified platform reviews, so they get a
 * source chip and a rating instead of a disclaimer — and they are rendered
 * here rather than reusing the portfolio's section so the home page stays on
 * one design system.
 */
function Stars({ count }: { count: number }) {
  return (
    <div role="img" aria-label={`${count} out of 5`} className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} aria-hidden="true" className="size-3.5 fill-accent text-accent" />
      ))}
    </div>
  );
}

export function ClientsSay() {
  return (
    <Section id="clients" labelledBy="clients-h" tone="raised">
      {/* Centred heading block, by request — the one section on the home page
          that reads from the middle out. */}
      <div data-reveal className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">
          {clientsSay.eyebrow}
        </p>
        <h2 id="clients-h" className="mt-3 font-display text-d2 font-medium text-balance text-text">
          {clientsSay.title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted">
          {clientsSay.intro}
        </p>
      </div>

      <ul
        data-stagger
        aria-label="Client reviews from Fiverr and Upwork"
        className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {clientReviews.map((review, i) => {
          const glow = CARD_GLOWS[i % CARD_GLOWS.length];
          return (
          // A <ul> may only hold <li>s; the <li> is the grid item and the
          // card fills it, so the layout is unchanged.
          <li key={`${review.name}-${review.quote.slice(0, 24)}`} className="flex">
          <GlassCard
            as="figure"
            data-stagger-item
            interactive
            lift
            className="group/review flex w-full flex-col overflow-hidden"
          >
            {/* Two bloomed lights, opposite corners, behind the glass. They
                brighten on hover; the quote above them keeps full contrast. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 -z-10 size-44 rounded-full opacity-70 blur-2xl transition-opacity duration-500 group-hover/review:opacity-100"
              style={{ background: `radial-gradient(circle, ${glow.a}, transparent 70%)` }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-12 -z-10 size-40 rounded-full opacity-60 blur-2xl transition-opacity duration-500 group-hover/review:opacity-90"
              style={{ background: `radial-gradient(circle, ${glow.b}, transparent 70%)` }}
            />
            <div className="flex items-center justify-between">
              <Quote aria-hidden="true" className="size-6 text-accent" />
              <Stars count={review.rating} />
            </div>

            <blockquote className="mt-5 flex-1">
              <p className="leading-relaxed text-pretty text-muted">{review.quote}</p>
            </blockquote>

            <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/12 font-mono text-xs font-medium uppercase text-accent"
              >
                {review.name.charAt(0)}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-text">{review.name}</span>
                <span className="block font-mono text-[0.625rem] uppercase tracking-[0.14em] text-faint">
                  {review.role}
                </span>
              </span>
            </figcaption>
          </GlassCard>
          </li>
          );
        })}
      </ul>
    </Section>
  );
}
