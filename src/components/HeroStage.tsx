"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import { usePrefs } from "@/lib/prefs";
import type { PhotoRecord } from "@/lib/photos";

/**
 * How long one slide holds. Short on purpose — the brief asked for a hero that
 * moves on in about two seconds — with the cross-fade and the copy transition
 * kept well under it, or a slide would still be arriving as the next one left.
 */
const SLIDE_MS = 2400;
const FADE_MS = 650;

/**
 * Unsplash attribution, required by their API guidelines for every photo we
 * show. Inlined rather than imported: the shared `PhotoCredit` export was
 * removed from components/Photo.tsx while this was being written, and the
 * licence obligation does not go away with it.
 */
function Credit({ photo, className = "" }: { photo: PhotoRecord; className?: string }) {
  return (
    <span className={className}>
      Photo by{" "}
      <a
        href={photo.authorUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline-offset-2 hover:underline"
      >
        {photo.author}
      </a>{" "}
      on{" "}
      <a
        href="https://unsplash.com/?utm_source=asnexa_website&utm_medium=referral"
        target="_blank"
        rel="noopener noreferrer"
        className="underline-offset-2 hover:underline"
      >
        Unsplash
      </a>
    </span>
  );
}

export type HeroStageSlide = {
  photo: PhotoRecord;
  caption: string;
  lineOne: string;
  lineTwo: string;
  subhead: string;
};

/**
 * The hero's moving half: cross-fading photos with a slow zoom, and the
 * headline and subhead that belong to the active slide.
 *
 * The copy lives here rather than in the server component because it changes
 * with the picture. First render is always slide 0, so the HTML that ships
 * (and that crawlers read) still carries the real <h1> and lead paragraph;
 * only later slides need JavaScript.
 *
 * `children` is the CTA row, which does not change between slides and stays
 * server-rendered — it is passed through so it can sit in its place between
 * the subhead and the slide controls.
 *
 * Only the first slide's image loads up front (it is the LCP image); each
 * next one mounts a step ahead of being shown, and only while the hero is
 * actually rotating. Rotation stops whenever motion is paused, whenever the
 * hero scrolls off screen, and whenever the tab goes to the background; the
 * slide controls still work by hand in every one of those states.
 */
export function HeroStage({
  slides,
  children,
}: {
  slides: HeroStageSlide[];
  children?: React.ReactNode;
}) {
  const prefs = usePrefs();
  const [{ active, prev }, setState] = useState({ active: 0, prev: -1 });
  const [loaded, setLoaded] = useState(1);
  /* Rotation runs only while the hero is actually on screen and the tab is in
     front. Both start true-by-default so a visitor who never scrolls still
     sees the hero move; the observer corrects `onScreen` on its first
     callback, which fires immediately after it starts observing. */
  const [onScreen, setOnScreen] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const n = slides.length;
  const show = useCallback(
    (i: number) => {
      setState((s) => (s.active === i ? s : { active: i, prev: s.active }));
      // Preload the slide after the one we're showing.
      setLoaded((l) => Math.max(l, Math.min(n, i + 2)));
    },
    [n],
  );

  /* Scrolled past the hero, the cross-fade is invisible work: it keeps
     decoding photographs, re-running the ken-burns keyframes and mounting
     slides nobody will see. */
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setOnScreen(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* A background tab gets its timers throttled but not stopped, so without
     this the hero drifts on for the whole time the tab is away and comes back
     mid-fade, several slides along. */
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.visibilityState === "hidden");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const running = prefs.motion && onScreen && !tabHidden && n > 1;

  /* Slide 2 warms up a step ahead of being shown — but only once rotation is
     actually running, so a hero that never cycles (motion off, scrolled past,
     background tab) never fetches a second photograph, and slides 3-5 are
     mounted only as `show` reaches them. */
  const mounted = Math.max(loaded, running ? Math.min(n, 2) : 1);
  const slide = slides[active];

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => show((active + 1) % n), SLIDE_MS);
    return () => clearTimeout(t);
  }, [active, n, running, show]);

  return (
    <>
      <div ref={stage} className="absolute inset-0 -z-10 overflow-hidden bg-plum" aria-hidden="true">
        {slides.slice(0, mounted).map((s, i) => (
          <div
            key={s.photo.id}
            className={`absolute inset-0 transition-opacity ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDuration: `${FADE_MS}ms` }}
          >
            {/* Remount on activation so the zoom restarts from 1x; the outgoing slide keeps zooming while it fades. */}
            <div
              key={i === active || i === prev ? `on-${i}-${i === active ? active : prev}` : "off"}
              className={`absolute inset-0 ${i === active || i === prev ? "kenburns" : ""}`}
              // The shared keyframes run 9s; at this cadence the zoom has to
              // finish inside one slide or it never reads as movement.
              style={{ animationDuration: `${SLIDE_MS + FADE_MS}ms` }}
            >
              <Photo photo={s.photo} sizes="100vw" preload={i === 0} alt="" />
            </div>
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#120a22]/92 via-[#120a22]/70 to-[#120a22]/25" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#120a22]/70 to-transparent" />
      </div>

      {/*
        aria-live is deliberately absent: the headline changes every couple of
        seconds, and announcing each one would talk over everything else. The
        slide buttons name their own slide instead.
      */}
      <h1
        id="hero-title"
        className="mt-6 max-w-4xl font-display text-[2.9rem] font-medium leading-[1.02] tracking-[-0.025em] text-balance sm:text-7xl xl:text-[5.6rem]"
      >
        <span key={`l1-${active}`} className="hero-copy block">
          {slide.lineOne}
        </span>
        {/* Both lines are block-level, so this space never shows; it keeps
            the heading's text "own the" rather than "ownthe" for crawlers. */}
        {" "}
        <span key={`l2-${active}`} className="hero-copy hero-copy--late block italic text-lilac-2">
          {slide.lineTwo}
        </span>
      </h1>
      <p
        key={`sub-${active}`}
        className="hero-copy hero-copy--late mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl"
      >
        {slide.subhead}
      </p>

      {children}

      <div className="mt-10 flex flex-wrap items-end justify-between gap-4 sm:mt-14">
        <div className="flex items-center gap-2" role="group" aria-label="Hero slide">
          {slides.map((s, i) => (
            <button
              key={s.photo.id}
              type="button"
              aria-label={`Show slide ${i + 1}: ${s.caption}`}
              aria-pressed={i === active}
              onClick={() => {
                show(i);
              }}
              className="group inline-flex h-8 items-center"
            >
              <span className="relative block h-[3px] w-10 overflow-hidden rounded-full bg-white/25">
                <span
                  key={i === active ? `bar-${active}-${running ? "run" : "hold"}` : "idle"}
                  className={`absolute inset-y-0 left-0 rounded-full bg-white ${i === active ? (running ? "hero-bar" : "w-full") : "w-0 group-hover:w-1/3"} transition-[width]`}
                  style={i === active && running ? { animationDuration: `${SLIDE_MS}ms` } : undefined}
                />
              </span>
            </button>
          ))}
          <span className="ml-3 hidden font-mono text-[0.7rem] uppercase tracking-[0.18em] text-white/70 sm:inline">
            {slide.caption}
          </span>
        </div>
      </div>
    </>
  );
}
