import { GlassVisual } from "@/components/three/GlassVisual";
import type { ArchetypeDProps } from "./types";
import { HeroCopy } from "./HeroShell";

/**
 * Archetype D — full-bleed 3D scene hero.
 *
 * The WebGL scene is a progressive enhancement, in this order:
 *   1. server HTML ships the headline and a pure-CSS glass orb (so the LCP
 *      element is text and paints immediately)
 *   2. the Three.js scene is dynamically imported after idle, and only when
 *      WebGL is present, data-saver is off and decorative motion is on
 *   3. it renders at DPR ≤ 1.5 and pauses when offscreen or the tab is hidden
 * See GlassVisual / GlassScene for the implementation.
 *
 * This is the one archetype that uses no clip-path technique: the scene is
 * already the artwork, and a clipped figure on top would be decoration
 * competing with decoration.
 */
export function ArchetypeD({
  hero,
  orbitLabels = [],
  idPrefix = "",
  headingAs = "h1",
}: ArchetypeDProps & { idPrefix?: string; headingAs?: "h1" | "h2" }) {
  const hid = `${idPrefix}hero-h`;
  return (
    <section
      aria-labelledby={hid}
      className="relative isolate flex min-h-[min(100svh,46rem)] items-center overflow-hidden py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="navy-aurora absolute inset-0" />
        <div className="navy-grid absolute inset-0" />
        {/* Scene sits behind the copy on small screens, beside it on large. */}
        <div className="absolute inset-y-0 right-0 w-full opacity-60 lg:w-[58%] lg:opacity-100">
          <GlassVisual className="absolute inset-0" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy via-navy/70 to-transparent" />
      </div>

      <div className="shell">
        <HeroCopy hero={hero} headingId={hid} headingAs={headingAs} />

        {orbitLabels.length > 0 && (
          <ul data-hero-in className="mt-10 flex flex-wrap gap-2" aria-label="Capabilities in this scene">
            {orbitLabels.map((label, i) => (
              <li
                key={label}
                data-float={i % 2 === 0 ? "" : undefined}
                className="lglass-thin rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-cream-2"
              >
                {label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
