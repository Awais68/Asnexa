import type { ArchetypeDProps } from "./types";
import { HeroSection } from "./HeroShell";

/**
 * Archetype D — flagship hero, arch crop.
 *
 * Reserved for the homepage and the top-level enterprise AI page. The hero is
 * the site-wide HeroSection with its glass box cut to a half-round arch, and
 * the capability labels sit in a band directly beneath it.
 *
 * It used to open on a full-bleed WebGL scene. That moved out when the photo
 * carousel became the hero on every page: two competing pieces of artwork in
 * one viewport is one too many, and on the homepage the Orbit section
 * immediately below is already the page's moving diagram. GlassVisual itself
 * is unchanged and still demonstrated on /design-system.
 */
export function ArchetypeD({
  hero,
  orbitLabels = [],
  idPrefix = "",
  headingAs = "h1",
}: ArchetypeDProps & { idPrefix?: string; headingAs?: "h1" | "h2" }) {
  const hid = `${idPrefix}hero-h`;
  return (
    <>
      <HeroSection hero={hero} shape="arch" headingId={hid} headingAs={headingAs} />

      {orbitLabels.length > 0 && (
        <div className="shell -mt-2 pb-4">
          <ul data-reveal className="flex flex-wrap gap-2" aria-label="Capabilities">
            {orbitLabels.map((label, i) => (
              <li
                key={label}
                data-float={i % 2 === 0 ? "" : undefined}
                className="lglass-thin rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-muted"
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
