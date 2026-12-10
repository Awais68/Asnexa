import Link from "next/link";
import { GlassCard } from "@/components/kit/GlassCard";
import { KitImage } from "@/components/kit/KitImage";
import { StatCounter } from "@/components/kit/StatCounter";
import { icon } from "@/components/kit/icons";
import type { ArchetypeBProps } from "./types";
import { HeroSection } from "./HeroShell";
import { titleCase } from "@/lib/title-case";

const spans: Record<NonNullable<Parameters<typeof tileSpan>[0]>, string> = {
  "1x1": "",
  "2x1": "sm:col-span-2",
  "1x2": "lg:row-span-2",
  "2x2": "sm:col-span-2 lg:row-span-2",
};
function tileSpan(span?: "1x1" | "2x1" | "1x2" | "2x2") {
  return spans[span ?? "1x1"];
}

/**
 * Archetype B — shared carousel hero + bento grid.
 *
 * The hero is the site-wide HeroSection, cropped to B's rounded-bento box.
 * Below it, a mixed-span tile grid. Tiles are peers, so the grid is a list;
 * each one can carry copy, an icon, a figure or a statistic, and optionally
 * link onward.
 *
 * Clip-path technique 3: the inverted/notched panel. One tile uses
 * `.shape-notch` to bite a corner out of its own box — decorative geometry
 * only, never applied to a text container's own flow.
 */
export function ArchetypeB({
  hero,
  tiles,
  idPrefix = "",
  headingAs = "h1",
}: ArchetypeBProps & { idPrefix?: string; headingAs?: "h1" | "h2" }) {
  const hid = `${idPrefix}hero-h`;
  return (
    <>
    <HeroSection hero={hero} shape="bento" headingId={hid} headingAs={headingAs} align="center" />
    <section aria-labelledby={`${idPrefix}tiles-h`} className="section relative isolate overflow-hidden">
      <div className="shell">
        <h2 id={`${idPrefix}tiles-h`} className="sr-only">
          {titleCase(hero.eyebrow)}
        </h2>

        <ul data-stagger className="grid auto-rows-[minmax(11rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((tile, i) => {
            const Ico = tile.icon ? icon(tile.icon) : null;
            const notched = i === 1;
            const content = (
              <>
                {tile.image && (
                  <KitImage
                    slot={tile.image}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    treatment="soft"
                    fill
                    className="-z-10"
                  />
                )}
                <div className="flex h-full flex-col">
                  {Ico && (
                    <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line-strong bg-raise text-accent">
                      <Ico aria-hidden="true" className="size-5" />
                    </span>
                  )}
                  {tile.stat ? (
                    <div className="mt-auto">
                      <StatCounter stat={tile.stat} size="sm" />
                    </div>
                  ) : (
                    <>
                      {/* A tile with a photo behind it always takes the
                          on-photo colour: the wash darkens the image in BOTH
                          themes, so `text-text` would be dark-on-dark in light
                          mode. */}
                      <h3
                        className={`mt-auto pt-6 font-display text-d3 font-medium leading-tight ${
                          tile.image ? "text-on-photo" : "text-text"
                        }`}
                      >
                        {tile.title}
                      </h3>
                      {tile.body && (
                        <p
                          className={`mt-2 text-sm leading-relaxed ${
                            tile.image ? "text-on-photo/85" : "text-muted"
                          }`}
                        >
                          {tile.body}
                        </p>
                      )}
                    </>
                  )}
                  {tile.href && (
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-soft">
                      Explore
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  )}
                </div>
              </>
            );

            return (
              <GlassCard
                key={tile.title}
                as="li"
                data-stagger-item
                interactive
                lift={Boolean(tile.href)}
                className={`group overflow-hidden ${tileSpan(tile.span)} ${notched ? "shape-notch !rounded-none" : ""}`}
              >
                {tile.href ? (
                  <Link href={tile.href} className="flex h-full flex-col focus-visible:outline-offset-8">
                    {content}
                  </Link>
                ) : (
                  content
                )}
              </GlassCard>
            );
          })}
        </ul>
      </div>
    </section>
    </>
  );
}
