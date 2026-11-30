"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefs } from "@/lib/prefs";

/**
 * Single GSAP owner for the page. Content is fully visible in the server HTML;
 * animations only run when the motion preference is on and the OS does not
 * ask for reduced motion.
 *
 * Hooks: [data-hero-in], [data-reveal], [data-stagger] > [data-stagger-item],
 * [data-count] (value in the attribute, suffix in data-suffix), [data-glass] (specular hotspot).
 */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const { ready, motion } = usePrefs();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const glass = Array.from(el.querySelectorAll<HTMLElement>("[data-glass]"));
    const onMove = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    glass.forEach((g) => g.addEventListener("pointermove", onMove, { passive: true }));
    return () => glass.forEach((g) => g.removeEventListener("pointermove", onMove));
  }, []);

  useEffect(() => {
    if (!ready || !motion || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-in]", {
          y: 34,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.09,
          delay: 0.1,
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((n) => {
          gsap.from(n, {
            y: 44,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: n, start: "top 86%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((wrap) => {
          gsap.from(wrap.querySelectorAll("[data-stagger-item]"), {
            y: 36,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: wrap, start: "top 84%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((n) => {
          const end = Number(n.dataset.count);
          const suffix = n.dataset.suffix ?? "";
          const counter = { v: 0 };
          n.textContent = `0${suffix}`;
          gsap.to(counter, {
            v: end,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: n, start: "top 92%", once: true },
            onUpdate: () => {
              n.textContent = `${Math.round(counter.v)}${suffix}`;
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((n) => {
          gsap.to(n, {
            yPercent: Number(n.dataset.parallax ?? -12),
            ease: "none",
            scrollTrigger: { trigger: n, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        gsap.to("[data-float]", {
          y: -12,
          rotation: 4,
          duration: 3.6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [ready, motion]);

  return <div ref={root}>{children}</div>;
}
