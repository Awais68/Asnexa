"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Single place where GSAP plugins get registered. Client components load it
 * through `loadGsap()` in ./gsap-loader so the plugin is
 * registered exactly once and never during SSR.
 */
let registered = false;
if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export { prefersReducedMotion } from "./reduced-motion";

/** Shared easing so GSAP motion matches the framer-motion curve used site-wide. */
export const EASE_OUT = "power3.out";

export { gsap, ScrollTrigger };
