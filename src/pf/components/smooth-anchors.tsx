"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Two jobs that used to be handled by `scroll-behavior: smooth` on <html>,
 * which had to go: the App Router calls `window.scrollTo` on every navigation,
 * and a smooth-scrolling root turns that into an animation that races the new
 * route's paint — you end up parked halfway down the previous page.
 *
 * 1. Same-page hash links still glide, handled here instead of in CSS.
 * 2. A real route change always lands at the top, after the paint.
 */
export function SmoothAnchors() {
  const pathname = usePathname();

  // 1 · Smooth in-page anchors.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;

      const anchor = (e.target as HTMLElement | null)?.closest?.("a");
      if (!anchor) return;

      const raw = anchor.getAttribute("href");
      if (!raw) return;

      // "#id" or "/current-path#id" — anything else is a real navigation.
      const hashIndex = raw.indexOf("#");
      if (hashIndex < 0) return;
      const path = raw.slice(0, hashIndex);
      if (path && path !== pathname && path !== `${pathname}/`) return;

      const id = raw.slice(hashIndex + 1);
      if (!id || id === "main") return;

      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  // 2 · Land at the top of a new route, unless it was opened at an anchor.
  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}
