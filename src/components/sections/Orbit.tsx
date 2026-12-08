"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/Photo";
import { photo } from "@/lib/photos";
import { usePrefs } from "@/lib/prefs";
import type { IconName } from "@/content/types";

export interface OrbitItem {
  slug: string;
  name: string;
  icon: IconName;
  href: string;
  /** Shown in the tooltip and read by screen readers. */
  summary: string;
}

/**
 * Decorative backdrop photographs. Positioned as three defocused discs behind
 * the diagram — one per corner of the section — so the rings turn over the
 * work rather than over a flat field. All decorative: alt="" throughout.
 */
const BACKDROP: { key: string; className: string; sizes: string }[] = [
  {
    key: "hero-code",
    className: "left-[-6%] top-[6%] size-[22rem] sm:size-[26rem]",
    sizes: "26rem",
  },
  {
    key: "hero-team",
    className: "right-[-8%] top-[32%] size-[20rem] sm:size-[24rem]",
    sizes: "24rem",
  },
  {
    key: "hero-voice",
    className: "bottom-[-8%] left-[38%] hidden size-[18rem] sm:block sm:size-[22rem]",
    sizes: "22rem",
  },
];

/**
 * "Services & Industries" — two concentric rings turning in opposite
 * directions, services on the inside and industries on the outside, with the
 * ASNEXA mark at the centre.
 *
 * Built from SVG ring guides plus real HTML anchors rather than SVG <a>
 * elements: every node has to be a tabbable link with a visible focus ring and
 * an accessible name, and ordinary anchors get all three for free.
 *
 * Motion is CSS (see `.orbit` in globals.css), so nothing is recomputed per
 * frame; this component only nudges one custom property on scroll and owns
 * the small-screen fallback. Three ways out of the animation:
 *
 *   - hover or focus anywhere in the diagram pauses both rings
 *   - motion off (OS reduced-motion or the site toggle) renders the two plain
 *     lists instead, with no absolute positioning at all
 *   - below 768px the diagram is replaced by a Services / Industries tab pair
 *
 * Both rings are built from content/services.ts and content/industries.ts, so
 * adding a service adds a node.
 */
export function Orbit({
  services,
  industries,
  id = "orbit",
}: {
  services: OrbitItem[];
  industries: OrbitItem[];
  id?: string;
}) {
  const prefs = usePrefs();
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<"services" | "industries">("services");

  /* Scroll nudges the diagram's scale a little as it passes.
     This used to be a GSAP ScrollTrigger scrub that also drove `--orbit-speed`,
     which multiplies the `animation-duration` of both rings and of all ~24
     counter-rotating nodes. Rewriting a duration every frame invalidates all
     of those animations every frame — a style-recalc storm on the one section
     with the most animated elements on the page. Scale alone is a single
     transform on the container, it costs nothing, and GSAP no longer has to
     load for it: the home page ships no tween engine at all now. */
  useEffect(() => {
    if (!prefs.motion) return;
    if (!window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }
    const el = root.current?.querySelector<HTMLElement>(".orbit");
    if (!el) return;

    let frame = 0;
    const paint = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 as the diagram's top edge enters the viewport, 1 as its bottom
      // edge leaves it.
      const p = Math.min(1, Math.max(0, (vh - r.top) / (r.height + vh)));
      el.style.setProperty("--orbit-scale", (0.94 + p * 0.08).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      el.style.removeProperty("--orbit-scale");
    };
  }, [prefs.motion]);

  const banner = photo("hero-city");
  const title = (
    <h2 id={`${id}-h`} className="font-display text-d2 font-medium text-balance text-white">
      Services{" "}
      <span className="orbit-title__spin text-lilac-2" aria-hidden="true">
        ✦
      </span>{" "}
      &amp; Industries
    </h2>
  );

  /** Ring nodes. `r` is the radius as a percentage of the box's half-width. */
  const ring = (items: OrbitItem[], r: number, terse: boolean) =>
    items.map((item, i) => {
      const angle = (i / items.length) * 2 * Math.PI - Math.PI / 2;
      return (
        <div
          key={item.slug}
          className="orbit__node"
          style={
            {
              "--x": `${50 + r * Math.cos(angle)}%`,
              "--y": `${50 + r * Math.sin(angle)}%`,
            } as React.CSSProperties
          }
        >
          <Link href={item.href} className="group block rounded-full" title={item.summary}>
            <span className={`orbit-chip ${terse ? "orbit-chip--terse" : ""}`}>
              <span className="orbit-chip__icon" aria-hidden="true">
                <Icon name={item.icon} className="size-3.5" />
              </span>
              <span className="orbit-chip__label" aria-hidden="true">
                {item.name}
              </span>
              {/* The visible label is clipped (long names) and, on the crowded
                  outer ring, hidden until hover — so the accessible name comes
                  from here instead, always complete. */}
              <span className="sr-only">{item.name}</span>
            </span>
          </Link>
        </div>
      );
    });

  const lists = (
    <div className="grid gap-10 sm:grid-cols-2">
      {[
        { label: "Services", items: services },
        { label: "Industries", items: industries },
      ].map((group) => (
        <div key={group.label}>
          <h3 className="font-mono text-eyebrow uppercase tracking-[0.2em] text-accent-soft">
            {group.label}
          </h3>
          <ul className="mt-4 grid gap-2">
            {group.items.map((item) => (
              <li key={item.slug}>
                <Link
                  href={item.href}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-panel px-4 py-3 transition-colors hover:border-line-strong hover:bg-raise"
                >
                  <span className="orbit-chip__icon mt-0.5" aria-hidden="true">
                    <Icon name={item.icon} className="size-3.5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-text">{item.name}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted">{item.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  const tabs = (
    <div className="mt-8 md:hidden">
      <div role="tablist" aria-label="Services and industries" className="flex gap-2">
        {(["services", "industries"] as const).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`${id}-tab-${key}`}
            aria-selected={tab === key}
            aria-controls={`${id}-panel-${key}`}
            onClick={() => setTab(key)}
            className={`min-h-11 flex-1 rounded-full border px-4 text-sm font-semibold capitalize transition-colors ${
              tab === key
                ? "border-accent-2 bg-accent-2 text-on-accent"
                : "border-line bg-panel text-muted"
            }`}
          >
            {key}
          </button>
        ))}
      </div>
      {(["services", "industries"] as const).map((key) => (
        <div
          key={key}
          role="tabpanel"
          id={`${id}-panel-${key}`}
          aria-labelledby={`${id}-tab-${key}`}
          hidden={tab !== key}
          className="mt-5"
        >
          <ul className="grid gap-2">
            {(key === "services" ? services : industries).map((item) => (
              <li key={item.slug}>
                <Link
                  href={item.href}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-panel px-4 py-3"
                >
                  <span className="orbit-chip__icon mt-0.5" aria-hidden="true">
                    <Icon name={item.icon} className="size-3.5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-text">{item.name}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted">{item.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <section ref={root} aria-labelledby={`${id}-h`} className="section relative isolate overflow-hidden">
      <div aria-hidden="true" className="orbit-field">
        {BACKDROP.map((tile) => {
          const record = photo(tile.key);
          if (!record) return null;
          return (
            <div key={tile.key} className={`orbit-field__tile ${tile.className}`}>
              <Photo photo={record} sizes={tile.sizes} alt="" />
            </div>
          );
        })}
        <div className="orbit-field__veil" />
      </div>

      <div className="shell">
        {/* Centred heading on a photographic banner: a city at night under a
            plum scrim, so the white type holds its contrast in both themes. */}
        <div className="on-dark relative isolate mx-auto overflow-hidden rounded-[2rem] px-6 py-14 text-center shadow-[0_30px_60px_-30px_rgba(28,16,48,0.6)] sm:px-12 sm:py-20">
          {banner && (
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <Photo photo={banner} sizes="(min-width: 1280px) 1200px, 100vw" alt="" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#120a22]/70 via-[#1c1030]/55 to-[#120a22]/80" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,92,255,0.25),transparent_70%)]" />
            </div>
          )}
          <div className="mx-auto max-w-3xl">
            {title}
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              {services.length} service lines applied across {industries.length} sectors. Every
              node is a page.
            </p>
          </div>
        </div>

        {/* With motion off, the diagram is replaced by the two lists outright —
            not hidden with CSS, so nothing spins and nothing is off-centre. */}
        {!prefs.motion ? (
          <div className="mt-12">{lists}</div>
        ) : (
          <>
            {tabs}
            <div className="mt-10 hidden md:block">
              <div className="mx-auto w-full max-w-[46rem]">
                <div className="orbit">
                  {/* Decorative ring guides. */}
                  <svg
                    viewBox="0 0 100 100"
                    className="orbit__guide"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <circle cx="50" cy="50" r="31" fill="none" stroke="var(--border)" strokeWidth="0.2" />
                    <circle cx="50" cy="50" r="46" fill="none" stroke="var(--border)" strokeWidth="0.2" />
                  </svg>

                  <div className="orbit__ring orbit__ring--outer">{ring(industries, 46, true)}</div>
                  <div className="orbit__ring orbit__ring--inner">{ring(services, 31, false)}</div>

                  <div className="orbit__core">
                    <Image
                      src="/brand/asnexa-mark-256.webp"
                      alt=""
                      width={128}
                      height={109}
                      className="orbit__core-mark"
                    />
                    <span className="font-display text-base font-semibold tracking-tight text-text sm:text-lg">
                      ASNEXA
                    </span>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-faint">
                      Applied AI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
