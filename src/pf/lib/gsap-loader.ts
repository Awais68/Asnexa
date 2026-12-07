"use client";

import { useEffect, useState, type RefObject } from "react";

type GsapModule = typeof import("./gsap");

let promise: Promise<GsapModule> | null = null;
let loaded: GsapModule | null = null;

/**
 * GSAP + ScrollTrigger are ~45 KB gzipped, so they are fetched on demand
 * instead of shipping in every page's initial bundle. The module is cached
 * after the first call.
 */
export function loadGsap(): Promise<GsapModule> {
  promise ??= import("./gsap").then((m) => (loaded = m));
  return promise;
}

/** The GSAP module if something already loaded it, otherwise null. */
export function peekGsap(): GsapModule | null {
  return loaded;
}

/**
 * True once the element is within `rootMargin` of the viewport. Used to defer
 * loading GSAP until a scroll-driven animation could actually run.
 */
export function useNearViewport(
  ref: RefObject<Element | null>,
  rootMargin = "300px"
): boolean {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, near]);

  return near;
}
