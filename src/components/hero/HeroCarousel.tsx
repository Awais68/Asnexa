"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import { Button } from "@/components/kit/Button";
import { SplitText } from "@/components/kit/SplitText";
import { usePrefs } from "@/lib/prefs";
import type { HeroChip, HeroShape } from "@/content/hero";
import type { HeroSlide } from "./slides";

const CLIP: Record<HeroShape, string> = {
  angled: "hero-shape-angled",
  bento: "hero-shape-bento",
  cinematic: "hero-shape-cinematic",
  arch: "hero-shape-arch",
  editorial: "hero-shape-editorial",
  notched: "hero-shape-notched",
};

/** The glass box's aspect ratio follows its crop, so the shape reads clearly. */
const PANEL_ASPECT: Record<HeroShape, string> = {
  angled: "aspect-[4/5]",
  bento: "aspect-square",
  cinematic: "aspect-[16/10]",
  arch: "aspect-[5/6]",
  editorial: "aspect-[3/4]",
  notched: "aspect-[4/5]",
};

export interface HeroCarouselProps {
  slides: HeroSlide[];
  /** Milliseconds per slide. */
  interval?: number;
  eyebrow: string;
  /** Rendered as masked rows for the split reveal. */
  titleLines: string[];
  accentLine?: string;
  description: string;
  ctas: { label: string; href: string }[];
  /** Stat chips inside the glass box. */
  chips?: HeroChip[];
  shape: HeroShape;
  headingId?: string;
  headingAs?: "h1" | "h2";
  /** Extra slides to show inside the box alongside the active one. */
  panelImages?: HeroSlide[];
}

/**
 * The hero every ASNEXA page shares.
 *
 *   background   full-bleed photo carousel — one slide per `interval`,
 *                defocused and slowly pushing in, crossfaded on opacity alone
 *                so there is no layout work and CLS stays at zero (the section
 *                reserves its height up front)
 *   left         eyebrow, headline, description and two CTAs, all sitting on a
 *                flat scrim panel so the type clears AA over any photograph
 *   right        a glass box holding one sharp photograph — the active slide,
 *                pushing in over the slide's own duration — cropped to this
 *                page's archetype shape
 *
 * Rotation stops on hover, on keyboard focus anywhere inside the hero, and
 * whenever the tab is hidden. With motion off (the OS asking for reduced
 * motion, or the user's own toggle) it never advances on its own and only the
 * first photo is ever mounted; the controls still work, so the other slides
 * remain reachable deliberately.
 *
 * The controls are `aria-live="off"`: a background photograph changing is not
 * something a screen reader should be interrupted for.
 */
export function HeroCarousel({
  slides,
  interval = 5000,
  eyebrow,
  titleLines,
  accentLine,
  description,
  ctas,
  chips,
  shape,
  headingId = "hero-h",
  headingAs: Heading = "h1",
  panelImages,
}: HeroCarouselProps) {
  const prefs = usePrefs();
  const n = slides.length;
  const [active, setActive] = useState(0);
  /** How many slides have been mounted. Never all of them at once. */
  const [mounted, setMounted] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);

  const show = useCallback(
    (i: number) => {
      const next = ((i % n) + n) % n;
      setActive(next);
      // Warm the slide after the one we are about to show.
      setMounted((m) => Math.max(m, Math.min(n, next + 2)));
    },
    [n],
  );

  // Pause while the tab is in the background: an invisible crossfade is pure
  // battery cost, and it would desynchronise the progress bars.
  useEffect(() => {
    const onVisibility = () => setHidden(document.visibilityState === "hidden");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const running = prefs.motion && !paused && !hidden && n > 1;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => show(active + 1), interval);
    return () => window.clearTimeout(t);
  }, [running, active, interval, show]);

  // With motion on, the second slide warms up behind the first.
  const live = Math.max(mounted, prefs.motion ? Math.min(n, 2) : 1);

  const dotState = (i: number) => {
    if (i !== active) return i < active ? "done" : "idle";
    if (!prefs.motion || n <= 1) return "done";
    return paused || hidden ? "paused" : "running";
  };

  // Imagery inside the box: one photograph, in step with the background.
  // It used to be a three-up mosaic, which read as a contact sheet rather than
  // as a window — a single frame is what the box was before, and what carries
  // the push-in legibly.
  const panel = useMemo(() => {
    const pool = panelImages?.length ? panelImages : slides;
    if (pool.length === 0) return undefined;
    return panelImages?.length ? pool[0] : pool[active % pool.length];
  }, [panelImages, slides, active]);

  const current = slides[active];
  const groupRef = useRef<HTMLDivElement>(null);

  if (n === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      /* A flex COLUMN, not a centred row: the controls are the last item in
         normal flow rather than absolutely positioned, so they can never be
         pushed out of the section by a long headline, and the section's height
         is its content's — which is what keeps CLS at zero. */
      className="relative isolate flex min-h-[min(100svh,46rem)] flex-col justify-center overflow-hidden pb-8 pt-14 sm:pt-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      {/* ---- Background carousel ---- */}
      <div className="absolute inset-0 -z-10 overflow-hidden bg-bg-deep">
        {slides.slice(0, live).map((slide, i) => (
          <div
            key={slide.record.id}
            className="hero-slide"
            data-active={i === active}
            aria-hidden={i !== active}
            style={{ "--hero-zoom": `${interval + 1400}ms` } as React.CSSProperties}
          >
            {/* Defocused and slowly pushing in. Re-keyed on activation so the
                zoom restarts from 1x rather than holding its end state. */}
            <div key={i === active ? `zoom-${active}` : "idle"} className="hero-slide__blur">
              <Photo
                photo={slide.record}
                /* The locally served first slide covers the viewport; other
                   blurred slides use half width behind 18px of blur. */
                sizes={slide.localSrc ? "100vw" : "60vw"}
                /* The first slide is the page's LCP element. `preload` replaces
                   the `priority` prop, which Next 16 deprecates. */
                preload={i === 0}
                localSrc={i === 0 ? slide.localSrc : undefined}
                alt=""
              />
            </div>
          </div>
        ))}
        {/* One flat scrim, never a gradient overlay. */}
        <div aria-hidden="true" className="absolute inset-0 bg-scrim" />
      </div>

      <div className="shell grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        {/* ---- Foreground left: copy on a solid scrim panel ---- */}
        <div className="on-dark relative max-w-2xl rounded-glass-lg bg-scrim-strong p-7 backdrop-blur-sm sm:p-10">
          <p data-hero-in className="font-mono text-eyebrow font-medium uppercase tracking-[0.26em] text-on-photo/80">
            {eyebrow}
          </p>
          <Heading
            id={headingId}
            data-hero-in
            data-split
            /* Deliberately below the page-wide `text-d1`: this headline sits
                in a half-width panel beside the glass box, where d1 wraps to
                four or five lines and pushes the hero past the fold. */
            className="mt-5 font-display text-[clamp(2.3rem,4.4vw,3.9rem)] font-medium leading-[1.02] tracking-[-0.03em] text-balance text-on-photo"
          >
            <SplitText lines={titleLines} />
            {accentLine && (
              <span className="split-line">
                <span className="text-lilac-2">{accentLine}</span>
              </span>
            )}
          </Heading>
          <p data-hero-in className="mt-5 max-w-xl leading-relaxed text-pretty text-on-photo/90 sm:text-lg">
            {description}
          </p>
          <div data-hero-in className="mt-7 flex flex-wrap items-center gap-3">
            {ctas.slice(0, 2).map((cta, i) => (
              <Button
                key={cta.href + cta.label}
                href={cta.href}
                size="lg"
                variant={i === 0 ? "primary" : "secondary"}
                magnetic={i === 0}
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>

        {/* ---- Foreground right: the glass box of imagery ----
            Stacks under the copy below 768px; no float or shape-outside is
            ever involved, so the text above it is never reflowed. */}
        <div data-hero-in className="relative">
          <figure
            className={`lglass hero-figure ${CLIP[shape]} ${PANEL_ASPECT[shape]} w-full p-3 sm:p-4`}
            style={{ "--hero-zoom": `${interval + 1400}ms` } as React.CSSProperties}
          >
            <div className="relative size-full overflow-hidden rounded-glass">
              {panel && (
                <div key={`panel-${panel.record.id}`} className="hero-figure__photo">
                  <Photo
                    photo={panel.record}
                    sizes="(min-width: 1024px) 42vw, 92vw"
                    localSrc={panel.localSrc}
                    alt={panel.alt}
                  />
                </div>
              )}
            </div>
            <figcaption className="sr-only">{current.alt}</figcaption>
          </figure>

          {chips && chips.length > 0 && (
            <ul
              aria-label="At a glance"
              className="pointer-events-none absolute -bottom-5 left-4 flex flex-wrap gap-2 sm:left-6"
            >
              {chips.slice(0, 3).map((c) => (
                <li key={c.label} className="lglass rounded-full px-4 py-2 text-sm">
                  <span className="font-display font-semibold text-text">{c.value}</span>{" "}
                  <span className="text-muted">{c.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* ---- Controls + attribution ---- */}
      <div className="on-dark relative z-10 mt-10">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div
            ref={groupRef}
            role="group"
            aria-label="Background photo"
            aria-live="off"
            className="flex items-center gap-2"
          >
            {slides.map((slide, i) => (
              <button
                key={slide.record.id}
                type="button"
                onClick={() => show(i)}
                aria-current={i === active}
                aria-label={`Show background photo ${i + 1} of ${n}: ${slide.label}`}
                className="group inline-flex h-9 items-center rounded-full px-0.5"
              >
                <span className="hero-dot">
                  <span
                    /* Re-keyed on activation so the fill animation restarts. */
                    key={i === active ? `run-${active}` : "idle"}
                    className="hero-dot__fill"
                    data-state={dotState(i)}
                    style={
                      i === active && prefs.motion
                        ? { animationDuration: `${interval}ms` }
                        : undefined
                    }
                  />
                </span>
              </button>
            ))}
            <span className="ml-3 hidden font-mono text-[0.7rem] uppercase tracking-[0.18em] text-on-photo/75 sm:inline">
              {current.label}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
