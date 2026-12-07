"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/pf/lib/utils";
import { prefersReducedMotion } from "@/pf/lib/reduced-motion";
import { onIdle } from "@/pf/lib/idle";

const ParticleField = dynamic(() => import("./particle-field"), { ssr: false });

/**
 * Mounts the WebGL particle backdrop only when the section is close to the
 * viewport, and never for visitors who asked for reduced motion, or on very
 * small screens where the cost outweighs the effect.
 */
export function SceneBackdrop({
  className,
  colors,
  count = 900,
  radius = 4.2,
  shell = true,
}: {
  className?: string;
  colors?: [string, string, string];
  count?: number;
  radius?: number;
  shell?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (window.matchMedia("(max-width: 767px)").matches) return;

    // The WebGL chunk is mounted on idle so it never competes with first
    // paint or hydration; the static dot-grid behind it covers the gap.
    let cancelIdle: (() => void) | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          cancelIdle = onIdle(() => setActive(true));
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelIdle?.();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      {active && (
        <ParticleField
          colors={colors}
          count={count}
          radius={radius}
          shell={shell}
        />
      )}
    </div>
  );
}
