import { GlassCard } from "@/components/kit/GlassCard";
import { KitImage } from "@/components/kit/KitImage";
import { StatCounter } from "@/components/kit/StatCounter";
import type { ArchetypeAProps } from "./types";
import { HeroBackdrop, HeroCopy } from "./HeroShell";

/**
 * Archetype A — split hero + sticky scroll story.
 *
 * Hero is a two-column split: copy left, a tall parallaxed figure right. The
 * story section below holds the statement column with CSS `position: sticky`
 * while the numbered panels scroll past it — no JavaScript involved, so it
 * cannot escape its section and it still works with motion turned off.
 *
 * Clip-path technique 1: the floated circular stat badge inside the sticky
 * column, with shape-outside: circle(50%) and a 10px shape-margin, so the
 * statement text wraps around it. Off below 768px.
 */
export function ArchetypeA({
  hero,
  story,
  badge,
  idPrefix = "",
  headingAs = "h1",
}: ArchetypeAProps & { idPrefix?: string; headingAs?: "h1" | "h2" }) {
  const hid = `${idPrefix}hero-h`;
  return (
    <>
      <section aria-labelledby={hid} className="relative isolate overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
        <HeroBackdrop />
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <HeroCopy hero={hero} headingId={hid} headingAs={headingAs} />
          {hero.image && (
            <figure data-hero-in className="relative">
              <div data-parallax="-8" className="relative">
                <KitImage
                  slot={hero.image}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  priority
                  className="aspect-[4/5] rounded-glass-lg"
                />
                <div aria-hidden="true" className="lglass pointer-events-none absolute inset-0 rounded-glass-lg" />
              </div>
              <div
                aria-hidden="true"
                data-float
                className="lglass glass-distort absolute -bottom-6 -left-6 hidden rounded-glass p-5 sm:block"
              >
                <span className="font-mono text-eyebrow uppercase text-cyan">Live system</span>
                <span className="mt-1 block font-display text-xl text-cream">Evaluated before release</span>
              </div>
            </figure>
          )}
        </div>
      </section>

      <section aria-labelledby={`${idPrefix}story-h`} className="section">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flow-root">
              {badge && (
                <div className="shape-circle lglass glass-distort" data-glass>
                  <StatCounter stat={{ ...badge, note: "" }} align="center" size="sm" />
                </div>
              )}
              <h2 id={`${idPrefix}story-h`} className="font-display text-d2 font-medium text-balance text-cream">
                {hero.eyebrow}
              </h2>
              <p className="mt-4 leading-relaxed text-cream-2">{badge?.note ?? hero.lead}</p>
            </div>
          </div>

          <ol data-stagger className="space-y-4">
            {story.map((s, i) => (
              <GlassCard key={s.title} as="li" data-stagger-item interactive lift>
                <span className="font-mono text-sm text-cyan">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-d3 font-medium text-cream">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-cream-2">{s.body}</p>
              </GlassCard>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
