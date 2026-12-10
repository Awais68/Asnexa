"use client";

import { useEffect } from "react";
import { usePrefs } from "@/lib/prefs";

/**
 * The RAG page's GSAP layer: the hero photo's entrance and drift, and the
 * section transition every `wipe` image plays as it scrolls in.
 *
 *  [data-rag-hero-photo]   circle clip-path opens from the centre, then the
 *                          photo drifts up against the scroll; its ring turns
 *  [data-rag-wipe]         a solid curtain ([data-rag-curtain]) lifts off the
 *                          photo while the photo ([data-rag-zoom]) settles
 *                          from a 1.18 zoom, scrubbed to the scroll
 *
 * GSAP and ScrollTrigger are imported here, on demand, after hydration, so
 * they stay out of the first load the same way the kit's MotionProvider keeps
 * them out. Everything renders in its final state on the server: with motion
 * off (the site toggle or prefers-reduced-motion) this component does nothing
 * and the page is complete. Elements already on screen when it runs are left
 * alone, so nothing the visitor can see flashes out and back in.
 */
export function RagScrollFx() {
  const { ready, motion } = usePrefs();

  useEffect(() => {
    if (!ready || !motion) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.9;

        /* hero photo: opens once, then drifts while the hero scrolls away */
        document.querySelectorAll<HTMLElement>("[data-rag-hero-photo]").forEach((el) => {
          const clip = el.querySelector<HTMLElement>("[data-rag-hero-clip]");
          const ring = el.querySelector<SVGElement>("[data-rag-hero-ring]");
          if (clip) {
            gsap.fromTo(
              clip,
              { clipPath: "circle(0% at 50% 50%)" },
              { clipPath: "circle(50% at 50% 50%)", duration: 1.4, ease: "expo.out", delay: 0.35 },
            );
          }
          if (ring) {
            gsap.fromTo(ring, { rotate: -60, opacity: 0 }, { rotate: 0, opacity: 1, duration: 1.8, ease: "power3.out", delay: 0.5 });
            gsap.to(ring, {
              rotate: 120,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top top+=80", end: "bottom top", scrub: true },
            });
          }
          gsap.to(el, {
            yPercent: -22,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top top+=80", end: "bottom top", scrub: true },
          });
        });

        /* section transition: curtain lift + zoom settle */
        document.querySelectorAll<HTMLElement>("[data-rag-wipe]").forEach((el) => {
          const curtain = el.querySelector<HTMLElement>("[data-rag-curtain]");
          const img = el.querySelector<HTMLElement>("[data-rag-zoom]");
          if (!below(el)) return;
          if (curtain) {
            gsap.fromTo(
              curtain,
              { scaleY: 1 },
              {
                scaleY: 0,
                duration: 1.05,
                ease: "expo.inOut",
                // Stay collapsed until the trigger fires: if the tween never
                // runs, the photo is still visible rather than covered.
                immediateRender: false,
                scrollTrigger: { trigger: el, start: "top 82%", once: true },
              },
            );
          }
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.18 },
              { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center 45%", scrub: 0.6 } },
            );
          }
        });
      });

      // Images and the WebGL canvases settle layout after load; re-measure once.
      requestAnimationFrame(() => ScrollTrigger.refresh());
      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [ready, motion]);

  return null;
}
