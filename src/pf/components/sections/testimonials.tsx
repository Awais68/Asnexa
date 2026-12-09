import { Quote, Star } from "lucide-react";
import { testimonials } from "@/pf/data/site";
import { Reveal } from "@/pf/components/reveal";

function Stars({ count }: { count: number }) {
  return (
    <div
      className="flex gap-0.5"
      aria-label={`${count} out of 5 stars`}
      role="img"
    >
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-[var(--color-highlight)] text-[var(--color-highlight)]" aria-hidden />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="text-center">
          <Reveal>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Client reviews
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              What clients say
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-2xl text-[var(--color-text-muted)] leading-relaxed">
              Verified 5-star reviews from Fiverr and Upwork clients. Real work,
              rated by the people it shipped for.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.05} className="h-full">
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-5 w-5 text-[var(--color-accent)]" aria-hidden />
                    <Stars count={t.rating} />
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    “{t.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--color-border)] pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-accent)]/10 font-mono text-xs font-medium uppercase text-[var(--color-accent)]">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
                      {t.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
