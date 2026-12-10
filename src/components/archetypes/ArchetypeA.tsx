import { GlassCard } from "@/components/kit/GlassCard";
import { StatCounter } from "@/components/kit/StatCounter";
import type { ArchetypeAProps } from "./types";
import { HeroSection } from "./HeroShell";
import { titleCase } from "@/lib/title-case";

/**
 * Archetype A — shared carousel hero + sticky scroll story.
 *
 * The hero is the site-wide HeroSection, cropped to A's angled corner. The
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
      <HeroSection hero={hero} shape="angled" headingId={hid} headingAs={headingAs} />

      <section aria-labelledby={`${idPrefix}story-h`} className="section">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flow-root">
              {badge && (
                <div className="shape-circle lglass glass-distort" data-glass>
                  <StatCounter stat={{ ...badge, note: "" }} align="center" size="sm" />
                </div>
              )}
              <h2 id={`${idPrefix}story-h`} className="font-display text-d2 font-medium text-balance text-text">
                {titleCase(hero.eyebrow)}
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{badge?.note ?? hero.lead}</p>
            </div>
          </div>

          <ol data-stagger className="space-y-4">
            {story.map((s, i) => (
              <GlassCard key={s.title} as="li" data-stagger-item interactive lift>
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-d3 font-medium text-text">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
              </GlassCard>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
