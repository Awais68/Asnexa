import { Quote, Star } from "lucide-react";
import { clientReviews, clientsSay } from "@/content/pages/clients";
import { GlassCard, Section, SectionHeader } from "@/components/kit";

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
      <SectionHeader
        id="clients-h"
        eyebrow={clientsSay.eyebrow}
        title={clientsSay.title}
        intro={clientsSay.intro}
      />

      <ul
        data-stagger
        aria-label="Client reviews from Fiverr and Upwork"
        className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {clientReviews.map((review) => (
          // A <ul> may only hold <li>s; the <li> is the grid item and the
          // card fills it, so the layout is unchanged.
          <li key={`${review.name}-${review.quote.slice(0, 24)}`} className="flex">
          <GlassCard
            as="figure"
            data-stagger-item
            interactive
            className="flex w-full flex-col"
          >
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
        ))}
      </ul>
    </Section>
  );
}
