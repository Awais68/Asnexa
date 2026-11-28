"use client";

import { useCallback, useEffect, useState } from "react";
import { Photo, PhotoCredit } from "@/components/Photo";
import { usePrefs } from "@/lib/prefs";
import type { PhotoRecord } from "@/lib/photos";

const SLIDE_MS = 7000;

/**
 * Cross-fading background photos with a slow zoom on the active slide.
 * Only the first slide loads up front (it is the LCP image); each next slide
 * mounts one step ahead of being shown, so we never download all five at once.
 * Rotation stops whenever motion is paused.
 */
export function HeroCarousel({ slides }: { slides: { photo: PhotoRecord; caption: string }[] }) {
  const prefs = usePrefs();
  const [{ active, prev }, setState] = useState({ active: 0, prev: -1 });
  const [loaded, setLoaded] = useState(1);
  const n = slides.length;
  const show = useCallback(
    (i: number) => {
      setState((s) => (s.active === i ? s : { active: i, prev: s.active }));
      // Preload the slide after the one we're showing.
      setLoaded((l) => Math.max(l, Math.min(n, i + 2)));
    },
    [n],
  );
  // With motion on, slide 2 warms up while slide 1 is shown.
  const mounted = Math.max(loaded, prefs.motion ? Math.min(n, 2) : 1);

  useEffect(() => {
    if (!prefs.motion) return;
    const t = setTimeout(() => show((active + 1) % n), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, n, prefs.motion, show]);

  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden bg-plum" aria-hidden="true">
        {slides.slice(0, mounted).map((s, i) => (
          <div
            key={s.photo.id}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`}
          >
            {/* Remount on activation so the zoom restarts from 1x; the outgoing slide keeps zooming while it fades. */}
            <div
              key={i === active || i === prev ? `on-${i}-${i === active ? active : prev}` : "off"}
              className={`absolute inset-0 ${i === active || i === prev ? "kenburns" : ""}`}
            >
              <Photo photo={s.photo} sizes="100vw" preload={i === 0} alt="" />
            </div>
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#120a22]/92 via-[#120a22]/70 to-[#120a22]/25" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#120a22]/70 to-transparent" />
      </div>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-4 sm:mt-14">
        <div className="flex items-center gap-2" role="group" aria-label="Background photo">
          {slides.map((s, i) => (
            <button
              key={s.photo.id}
              type="button"
              aria-label={`Show photo ${i + 1}: ${s.caption}`}
              aria-pressed={i === active}
              onClick={() => {
                show(i);
              }}
              className="group inline-flex h-8 items-center"
            >
              <span className="relative block h-[3px] w-10 overflow-hidden rounded-full bg-white/25">
                <span
                  key={i === active ? `bar-${active}` : "idle"}
                  className={`absolute inset-y-0 left-0 rounded-full bg-white ${i === active ? (prefs.motion ? "hero-bar" : "w-full") : "w-0 group-hover:w-1/3"} transition-[width]`}
                  style={i === active && prefs.motion ? { animationDuration: `${SLIDE_MS}ms` } : undefined}
                />
              </span>
            </button>
          ))}
          <span className="ml-3 hidden font-mono text-[0.7rem] uppercase tracking-[0.18em] text-white/70 sm:inline">
            {slides[active].caption}
          </span>
        </div>
        <PhotoCredit photo={slides[active].photo} className="text-[0.7rem] text-white/55" />
      </div>
    </>
  );
}
