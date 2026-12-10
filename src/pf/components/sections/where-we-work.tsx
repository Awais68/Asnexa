import { regions } from "@/content/regions";
import { MarketHelper } from "@/components/MarketHelper";
import { SectionHeading } from "@/pf/components/section-heading";
import { GsapStagger } from "@/pf/components/motion/gsap-fx";

/**
 * Where we work.
 *
 * This was the home page's "markets" grid. It belongs on About: it is a fact
 * about the company — one remote team, clients in several time zones — not a
 * sales argument the home page needs to make on the way down.
 *
 * Rebuilt against the portfolio tokens (`var(--color-border)` and friends)
 * rather than lifted across: pf.css redeclares the design tokens inside its
 * `[data-pf]` subtree, so the home page's `bg-panel` / `text-accent-soft`
 * classes do not mean the same colours here — `accent-soft` in particular is
 * a near-transparent tint and the emphasis would have vanished.
 *
 * `regions` is the single source for both this grid and the helper's country
 * list, and it deliberately claims no local offices, partners or support-hour
 * guarantees — see src/content/regions.ts.
 */
export function WhereWeWork() {
  return (
    <section
      id="where-we-work"
      className="border-b border-[var(--color-border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Where we work"
          title="Clients All Over the World, One Remote Team."
          gradientWord="One Remote Team."
          description="We work with teams on every continent through video workshops, shared boards and async updates, with meeting times agreed for your time zone up front."
        />

        <GsapStagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((r, i) => (
            <article
              key={r.code}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-300 hover:border-[var(--color-accent)]/55"
            >
              <span
                aria-hidden="true"
                className="absolute -right-3 -top-6 font-display text-[6.5rem] font-semibold leading-none text-[var(--color-text)]/[0.05]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="relative font-display text-xl font-semibold tracking-tight sm:text-2xl">
                {r.name}
              </h3>
              <p className="relative mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {r.collaboration}
              </p>
              <ul className="relative mt-4 flex flex-wrap gap-1.5">
                {r.countries.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-[var(--color-border)] px-2.5 py-1 text-[0.78rem] text-[var(--color-text-muted)]"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </GsapStagger>

        <p className="mt-5 text-sm text-[var(--color-text-faint)]">
          Not listed? We still work with you. These are examples, not a limit.
        </p>

        <div className="mt-12">
          <MarketHelper />
        </div>
      </div>
    </section>
  );
}
