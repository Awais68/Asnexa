"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { usePrefs } from "@/lib/prefs";
import type { WaveApi } from "@/components/three/IndustryWave";

const IndustryWave = dynamic(() => import("@/components/three/IndustryWave"), { ssr: false });

/**
 * Motion layer for the industry hero. The hero's markup is a server component
 * passed in as children, so the copy is in the HTML and readable with no
 * JavaScript; this adds:
 *
 *  - the Three.js wave field behind it (lazy, WebGL + motion only)
 *  - a GSAP entrance: heading words rise out of their line boxes, the rest
 *    of the copy and the organic panel follow, and the wave swells in
 *  - a scrubbed ScrollTrigger: photo drifts and zooms, wave fades and the
 *    copy lifts away as the hero leaves the viewport
 *
 * Heading words animate transform only (never opacity), so the largest text
 * on the page paints immediately and LCP is not held back by the entrance.
 */
export function HeroMotion({
  children,
  accent,
  className = "",
  wave: waveEnabled = true,
}: {
  children: React.ReactNode;
  accent: string;
  className?: string;
  /** Render the Three.js wave field behind the hero. Off = a clean static
   *  photo backdrop with only the subtle GSAP entrance. */
  wave?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const wave = useRef<WaveApi | null>(null);
  const { ready, motion, webgl } = usePrefs();
  const live = ready && motion;

  useEffect(() => {
    const el = root.current;
    if (!live || !el) return;
    let revert: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hw]", { yPercent: 110, duration: 1.05, stagger: 0.045 })
          .from("[data-hm]", { y: 28, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, "-=0.75")
          .from(
            "[data-organic]",
            { scale: 0.86, rotate: -5, autoAlpha: 0, duration: 1.3, ease: "expo.out", transformOrigin: "60% 50%" },
            "-=0.9",
          );

        // The wave mounts asynchronously; poll briefly for its uniforms
        // rather than coupling the two components' lifecycles.
        const swell = () => {
          if (!wave.current) return void gsap.delayedCall(0.1, swell);
          gsap.fromTo(wave.current.uniforms.uAmp, { value: 0 }, { value: 1, duration: 2.6, ease: "power2.out" });
          gsap.to(wave.current.uniforms.uFade, {
            value: 0.15,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
          });
        };
        if (waveEnabled) swell();

        // Slow idle breathing on the organic panel, decorative only.
        gsap.to("[data-organic-inner]", { y: -10, rotate: 1.2, duration: 5, yoyo: true, repeat: -1, ease: "sine.inOut" });

        const scrub = { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to("[data-hero-photo]", { scale: 1.12, yPercent: 8, ease: "none", scrollTrigger: scrub });
        gsap.to("[data-hero-copy]", { yPercent: -10, autoAlpha: 0.35, ease: "none", scrollTrigger: scrub });
      }, el);
      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [live, waveEnabled]);

  return (
    <div ref={root} className={`relative isolate ${className}`}>
      {waveEnabled && live && webgl && <IndustryWave color={accent} apiRef={wave} />}
      {children}
    </div>
  );
}
