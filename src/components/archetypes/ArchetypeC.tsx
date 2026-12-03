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
 * Clip-path technique 2: each card's figure is clipped with polygon() and the
 * same polygon is set as shape-outside, so the tag list beneath it wraps to the
 * angled edge rather than to a rectangle.
 */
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
          {items.map((item) => (
            <GlassCard key={item.index} as="li" interactive padding="none" className="group overflow-hidden">
              <div className="flow-root p-7">
                {/* Technique 2: identical polygon() for clip-path and shape-outside,
                    so the copy below wraps to the angled edge of the figure. */}
                {item.image && (
                  <KitImage
                    slot={item.image}
                    sizes="(min-width: 640px) 16rem, 82vw"
                    className="shape-poly"
                  />
                )}
                <span className="font-mono text-sm text-cyan">{item.index}</span>
                <h3 className="mt-3 font-display text-d3 font-medium leading-tight text-cream">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-cream-2">{item.body}</p>
                {item.tags && (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
                    {item.tags.map((t) => (
                      <li key={t} className="rounded-full border border-white/12 px-3 py-1 text-xs text-cream-2">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </GlassCard>
          ))}
        </ol>
      </div>

      <p className="shell mt-6 font-mono text-xs uppercase tracking-[0.2em] text-cream-3">
        <span className="lg:hidden">Swipe to browse →</span>
        <span className="hidden lg:inline">Keep scrolling →</span>
      </p>
    </section>
  );
}
