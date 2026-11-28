"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { canUse3D, claimScene, usePrefs } from "@/lib/prefs";

const FooterScene = dynamic(() => import("./FooterScene"), { ssr: false });

/**
 * Lazy-mounts the footer canvas only when the footer is near the viewport.
 * Static wave artwork is always present underneath as the fallback.
 */
export function FooterVisual() {
  const prefs = usePrefs();
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nearIo = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px 0px" });
    const viewIo = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    nearIo.observe(el);
    viewIo.observe(el);
    const onVis = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      nearIo.disconnect();
      viewIo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Footer takes the render loop while visible; the hero loop pauses.
  useEffect(() => {
    claimScene(inView ? "footer" : null);
  }, [inView]);

  const mount = near && canUse3D(prefs) && prefs.motion;
  const running = ready && inView && pageVisible && prefs.motion;

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        className={`absolute inset-x-0 bottom-0 h-[70%] w-full transition-opacity duration-700 ${mount && ready ? "opacity-0" : "opacity-60"}`}
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${220 + i * 14} C 250 ${150 + i * 10}, 450 ${300 + i * 6}, 700 ${210 + i * 12} S 1050 ${150 + i * 8}, 1200 ${230 + i * 10}`}
            fill="none"
            stroke="#B9A4FF"
            strokeOpacity={0.08 + i * 0.025}
            strokeWidth="1.2"
            strokeDasharray="2 6"
          />
        ))}
      </svg>
      {mount && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <FooterScene running={running} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
