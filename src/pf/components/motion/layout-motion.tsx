"use client";

import { LazyMotion } from "framer-motion";

// Separate module so domMax (layout projection, drag) becomes its own chunk.
const loadDomMax = () => import("./dom-max").then((mod) => mod.default);

/**
 * Wraps the few trees that use `layout` / `layoutId`. The root provider only
 * ships domAnimation; this fetches domMax after mount. Until it lands, layout
 * changes snap instead of animating, which only matters for filter clicks.
 */
export function LayoutMotion({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={loadDomMax}>{children}</LazyMotion>;
}
