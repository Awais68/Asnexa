"use client";

import { useEffect, useRef } from "react";

/**
 * Asymmetric clip-path reveal for one editorial image.
 * Without JS, or with reduced motion, the image is simply shown in full.
 *
 * This was a GSAP timeline, which meant every page carrying an editorial
 * image pulled the whole tween engine (~43 KB gzipped, and a ScrollTrigger
 * instance) into its first load for one non-repeating transition. A clip-path
 * and a scale are both plain interpolatable properties, so a CSS transition
 * flipped by an IntersectionObserver gives the same reveal for no library at
 * all — see `.clip-reveal` in globals.css.
 */
export function ClipReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen at hydration: leave it alone rather than clipping
    // something the visitor is looking at.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return;

    el.dataset.clip = "hold";
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        el.dataset.clip = "in";
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.dataset.clip = "";
    };
  }, []);
  return (
    <div ref={ref} className={`clip-reveal ${className}`}>
      {children}
    </div>
  );
}
