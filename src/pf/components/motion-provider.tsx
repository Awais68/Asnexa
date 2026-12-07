"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/**
 * Global framer-motion config. Components use `m` instead of `motion`, so only
 * the domAnimation feature set (animate, exit, hover/tap/focus, inView) ships
 * up front; `strict` throws if a full `motion` component sneaks back in.
 * Layout animations need domMax, loaded on demand by <LayoutMotion>.
 * `reducedMotion="user"` makes every motion component respect the visitor's
 * prefers-reduced-motion setting.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
