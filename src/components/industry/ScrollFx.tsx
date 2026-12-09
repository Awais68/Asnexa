"use client";

import { useEffect, useRef } from "react";
import { usePrefs } from "@/lib/prefs";

/**
 * GSAP ScrollTrigger effects for the industry template, declared with data
 * attributes so the sections stay server components:
 *
 *  data-clip-reveal="left|right"  media wipes open with clip-path inset()
 *                                 while the photo inside settles from 1.15×
 *  data-stack-card                sticky card that shrinks and dims as the
 *                                 next one slides over it (desktop only)
 *  data-drift="-8"                gentle yPercent drift, scrubbed
 *
 * Everything is visible in the server HTML; effects are added only when the
 * visitor's motion preference is on, and fully reverted otherwise.
 */
export function ScrollFx({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const { ready, motion } = usePrefs();

  useEffect(() => {
    const el = root.current;
    if (!ready || !motion || !el) return;
    let revert: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia(el);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-clip-reveal]", el).forEach((n) => {
          const fromRight = n.dataset.clipReveal === "right";
          const img = n.querySelector("img");
          const tl = gsap.timeline({
            scrollTrigger: { trigger: n, start: "top 82%", once: true },
            defaults: { ease: "expo.out", duration: 1.4 },
          });
          tl.fromTo(
            n,
            { clipPath: fromRight ? "inset(0% 0% 0% 100% round 28px)" : "inset(0% 100% 0% 0% round 28px)" },
            { clipPath: "inset(0% 0% 0% 0% round 28px)" },
          );
          if (img) tl.fromTo(img, { scale: 1.15 }, { scale: 1 }, 0);
        });

        gsap.utils.toArray<HTMLElement>("[data-drift]", el).forEach((n) => {
          gsap.to(n, {
            yPercent: Number(n.dataset.drift ?? -8),
            ease: "none",
            scrollTrigger: { trigger: n, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", el);
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.94,
            autoAlpha: 0.55,
            ease: "none",
            transformOrigin: "50% 0%",
            scrollTrigger: { trigger: next, start: "top 85%", end: "top 25%", scrub: true },
          });
        });
      });

      revert = () => mm.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [ready, motion]);

  return <div ref={root}>{children}</div>;
}
