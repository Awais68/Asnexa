"use client";

import { useEffect, useState, type RefObject } from "react";
import { prefersReducedMotion } from "@/pf/lib/reduced-motion";
import { onIdle } from "@/pf/lib/idle";

/**
 * True once `ref` is near the viewport and the main thread is idle. Stays
 * false for reduced-motion visitors and on phones, so the WebGL chunk is
 * never fetched there. Same policy as SceneBackdrop.
 */
export function useDeferredMount(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "300px",
): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (window.matchMedia("(max-width: 767px)").matches) return;

    let cancelIdle: (() => void) | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          cancelIdle = onIdle(() => setActive(true));
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelIdle?.();
    };
  }, [ref, rootMargin]);

  return active;
}
