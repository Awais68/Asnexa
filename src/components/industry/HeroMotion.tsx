"use client";

import { useEffect, useRef } from "react";
import { usePrefs } from "@/lib/prefs";

/**
 * Motion layer for the industry hero. The hero's markup is a server component
 * passed in as children, so the copy is in the HTML and readable with no
 * JavaScript; this adds:
 *
 *  - a GSAP entrance: heading words rise out of their line boxes, the rest
 *    of the copy and the organic panel follow
 *  - a scrubbed ScrollTrigger: the photo drifts and zooms and the copy lifts
 *    away as the hero leaves the viewport
 *
 * The backdrop is the vertical's own photograph (see IndustryHero), not a
 * generated particle field — the hero should read as a crafted photo, not a
 * synthetic effect. Heading words animate transform only (never opacity), so
 * the largest text on the page paints immediately and LCP is not held back by
 * the entrance.
 */
export function HeroMotion({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const { ready, motion } = usePrefs();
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
  }, [live]);

  return (
    <div ref={root} className={`relative isolate ${className}`}>
      {children}
    </div>
  );
}
