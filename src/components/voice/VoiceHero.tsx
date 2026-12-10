"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Button } from "@/components/kit/Button";
import { SplitText } from "@/components/kit/SplitText";
import { VoiceLineVisual } from "@/components/three/VoiceLineVisual";
import { usePrefs } from "@/lib/prefs";
import type { HeroContent } from "@/components/archetypes/types";

export interface VoiceHeroMedia {
  /** The decorative field behind the whole hero. */
  field: { src: string; alt: "" };
  /** The one sharp photograph, inside the angled panel. */
  inset: { src: string; alt: string };
}

/**
 * The AI Voice Agents hero.
 *
 * Three layers, and only the middle one is content:
 *
 *   field   a dark particle wave, full bleed behind everything, veiled by the
 *           flat --scrim so the type over it clears AA in both themes
 *   copy    eyebrow, split headline, lead, two CTAs and the proof chips
 *   figure  the live call trace (WebGL, with a solid still underneath) on an
 *           angled polygon panel, with a solid accent plate cut to the exact
 *           same polygon offset behind it
 *
 * Clip-path technique: polygon() clip-path on the figure, with a matching
 * polygon on the plate behind it — decorative only, and dropped below 768px
 * where a 5% slice off a narrow image is noise rather than shape. No body
 * copy is ever inside a clipped box.
 *
 * Motion: ONE orchestrated entrance. GSAP opens the panel with a clip-path
 * wipe, lifts the plate in behind it and pops the chips; the copy beside it is
 * animated by the page's MotionProvider (`data-hero-in`), so the two halves
 * arrive together without two engines fighting over the same nodes. Gated on
 * the visitor's motion preference — with motion off the hero is simply there.
 */
export function VoiceHero({
  hero,
  media,
  headingId = "hero-h",
}: {
  hero: HeroContent;
  media: VoiceHeroMedia;
  headingId?: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const { ready, motion } = usePrefs();

  useEffect(() => {
    const el = stage.current;
    if (!ready || !motion || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void (async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled || !stage.current) return;
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero-plate]", { xPercent: -6, yPercent: 6, opacity: 0, duration: 0.9 })
          .fromTo(
            "[data-hero-panel]",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.1 },
            "-=0.7",
          )
          .from("[data-hero-chip]", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.45");
      }, stage);
      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [ready, motion]);

  return (
    <section
      aria-labelledby={headingId}
      className="on-dark relative isolate -mt-20 overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44"
    >
      {/* the field */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image
          src={media.field.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
      </div>
      <div aria-hidden="true" className="scrim-strong absolute inset-0 -z-10" />
      <div aria-hidden="true" className="field-grid absolute inset-0 -z-10 opacity-40" />

      <div ref={stage} className="shell grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* ── the copy ──────────────────────────────────────────────────── */}
        <div className="max-w-2xl">
          <p data-hero-in className="font-mono text-eyebrow font-medium uppercase text-accent-soft">
            {hero.eyebrow}
          </p>
          <h1
            id={headingId}
            data-hero-in
            data-split
            className="mt-5 font-display text-d1 font-medium text-balance text-on-photo"
          >
            <SplitText lines={hero.titleLines} />
            {hero.accentLine && (
              <span className="split-line">
                <span className="text-accent-soft">{hero.accentLine}</span>
              </span>
            )}
          </h1>
          <p data-hero-in className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-on-photo/85 sm:text-xl">
            {hero.lead}
          </p>
          <div data-hero-in className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={hero.primary.href} size="lg" magnetic>
              {hero.primary.label}
            </Button>
            {hero.secondary && (
              <Button href={hero.secondary.href} variant="secondary" size="lg">
                {hero.secondary.label}
              </Button>
            )}
          </div>
          {hero.chips && hero.chips.length > 0 && (
            <ul data-hero-in className="mt-8 flex flex-wrap gap-2" aria-label="At a glance">
              {hero.chips.map((c) => (
                <li key={c} className="lglass-thin rounded-full px-4 py-1.5 text-sm text-on-photo">
                  {c}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ── the figure ────────────────────────────────────────────────── */}
        <div>
          <div className="relative">
            <div
              data-hero-panel
              className="voice-cut relative isolate aspect-[5/4] w-full bg-bg-deep ring-1 ring-inset ring-line-strong"
            >
              {/* the photograph this page is actually about: the desk a call lands on */}
              <Image
                src={media.inset.src}
                alt={media.inset.alt}
                fill
                sizes="(min-width: 1024px) 40rem, 100vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="duotone" />
              <VoiceLineVisual className="absolute inset-0" />
              <p className="absolute inset-x-7 bottom-6 font-mono text-xs leading-relaxed text-on-photo/85">
                One call, written as it happens: the caller above the line, the agent below it.
              </p>
            </div>
            <div data-hero-plate className="voice-plate" aria-hidden="true" />
          </div>

          {hero.media?.chips && hero.media.chips.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-3 md:mt-12" aria-label="Design targets">
              {hero.media.chips.map((c) => (
                <li
                  key={c.label}
                  data-hero-chip
                  className="lglass-thin rounded-full px-5 py-2.5 text-sm text-on-photo"
                >
                  <span className="font-display text-base font-semibold text-accent-soft">{c.value}</span>
                  <span className="ml-2 text-on-photo/85">{c.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
