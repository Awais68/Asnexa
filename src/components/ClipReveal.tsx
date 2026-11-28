"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Asymmetric clip-path reveal for one editorial image (GSAP-owned).
 * Without JS, or with reduced motion, the image is simply shown in full.
 */
export function ClipReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const el = ref.current;
      if (!el) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", once: true } });
      tl.fromTo(
        el,
        { clipPath: "polygon(8% 14%, 62% 4%, 92% 30%, 84% 92%, 26% 86%, 2% 58%)" },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 100%)",
          duration: 1.3,
          ease: "expo.out",
        },
      ).fromTo(el.querySelector("img"), { scale: 1.12 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0);
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
