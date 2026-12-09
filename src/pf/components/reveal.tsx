"use client";

import {
  inView,
  m,
  useAnimationControls,
  type LegacyAnimationControls,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { prefersReducedMotion } from "@/pf/lib/reduced-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT_MARGIN = "-80px";

/**
 * Server HTML renders the content fully visible (`initial={false}`), so it
 * paints without waiting for JS and counts for LCP. After hydration, a block
 * that is still below the viewport is switched to "hidden" and plays its
 * entrance when scrolled into view; one already on screen is left alone, so
 * nothing the visitor can see ever flashes out and back in.
 */
function useRevealControls(
  ref: RefObject<HTMLDivElement | null>
): LegacyAnimationControls {
  const controls = useAnimationControls();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    controls.set("hidden");
    return inView(
      el,
      () => {
        controls.start("show");
      },
      { margin: VIEWPORT_MARGIN }
    );
  }, [controls, ref]);

  return controls;
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useRevealControls(ref);

  return (
    <m.div
      ref={ref}
      initial={false}
      animate={controls}
      variants={{
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, delay, ease: EASE },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function RevealStagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useRevealControls(ref);

  return (
    <m.div
      ref={ref}
      initial={false}
      animate={controls}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.08 } },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};
