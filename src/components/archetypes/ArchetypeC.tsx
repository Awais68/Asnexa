import { GlassCard } from "@/components/kit/GlassCard";
import { KitImage } from "@/components/kit/KitImage";
import { SectionHeader } from "@/components/kit/SectionHeader";
import type { ArchetypeCProps } from "./types";

/**
 * Archetype C — horizontal scroll showcase.
 *
 * On large screens MotionProvider pins the section and translates the rail
 * sideways as the page scrolls. Everywhere else — and whenever motion is off —
 * the rail stays a native scroll-snap swipe rail, which is why it is built as
 * overflow-x by default and only has `overflow-x: visible` applied once the
 * pinned behaviour actually takes over.
 *
 * Every card used to clip its figure with the same polygon (technique 2), so
 * six cards in a row read as one card repeated six times. They now cycle
 * through six figure treatments instead — angled float, full-bleed head,
 * circular float, arch, notched band, side strip — each with its own hover
 * move, defined under `.rail-fig` in globals.css. Technique 2 is still in the
 * set; it is now one of six rather than all of them.
 */
const FIGURES = ["poly", "band", "disc", "arch", "notch", "strip"] as const;

/** Treatments that span the card's full width, above the padded body. */
const FULL_BLEED = new Set<string>(["band", "notch"]);

export function ArchetypeC({
  eyebrow,
  title,
  intro,
  items,
  idPrefix = "",
}: ArchetypeCProps & { idPrefix?: string }) {
  const hid = `${idPrefix}showcase-h`;
  return (
    <section aria-labelledby={hid} data-hscroll className="section relative overflow-hidden">
      <div className="shell">
        <SectionHeader id={hid} eyebrow={eyebrow} title={title} intro={intro} />
      </div>

      <div className="mt-12">
        <ol className="hrail pb-4" aria-label={title}>
          {items.map((item, i) => {
            const variant = FIGURES[i % FIGURES.length];
            const full = FULL_BLEED.has(variant);
            const figure = item.image ? (
              <KitImage
                slot={item.image}
                sizes="(min-width: 640px) 30rem, 82vw"
                className={`rail-fig rail-fig--${variant}`}
              />
            ) : null;

            return (
              <GlassCard
                key={item.index}
                as="li"
                interactive
                padding="none"
                className="group overflow-hidden"
              >
                {full && figure}
                <div className="flow-root p-7">
                  {!full && figure}
                  <span className="font-mono text-sm text-accent">{item.index}</span>
                  <h3 className="mt-3 font-display text-d3 font-medium leading-tight text-text">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
                  {item.tags && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
                      {item.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-line-strong px-3 py-1 text-xs text-muted"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </GlassCard>
            );
          })}
        </ol>
      </div>

      <p className="shell mt-6 font-mono text-xs uppercase tracking-[0.2em] text-faint">
        <span className="lg:hidden">Swipe to browse →</span>
        <span className="hidden lg:inline">Keep scrolling →</span>
      </p>
    </section>
  );
}
