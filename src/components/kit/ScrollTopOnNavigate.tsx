"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Every real route change lands at the top of the page, so a visitor clicking
 * a link always arrives at the hero instead of part-way down the previous
 * route's restored scroll position (Next.js restores scroll by default).
 *
 * `behavior: "auto"` overrides the smooth scroll set on <html> in globals.css,
 * so the jump is instant and deterministic rather than an animation that can
 * race the new route's paint.
 *
 * In-page hash links are left alone: a visitor jumping to a section on the
 * same page keeps that behaviour (handled by HashOpener / SmoothAnchors).
 */
export function ScrollTopOnNavigate() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    const goTop = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const raf = requestAnimationFrame(() => requestAnimationFrame(goTop));
    const t = window.setTimeout(goTop, 0);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [pathname]);

  return null;
}
