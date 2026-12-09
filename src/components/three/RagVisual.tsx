"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { canUse3D, usePrefs } from "@/lib/prefs";

const RagScene = dynamic(() => import("./RagScene"), { ssr: false });

/** A fixed constellation for the still: deterministic, so it never shifts. */
const dots = (() => {
  let s = 7;
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: 60 }, (_, i) => {
    const a = ((i % 6) / 6) * Math.PI * 2 + 0.4;
    return {
      x: 50 + Math.cos(a) * 28 + (r() - 0.5) * 16,
      y: 50 + Math.sin(a) * 20 + (r() - 0.5) * 14,
      hit: i % 6 === 0 && i < 30,
    };
  });
})();

/**
 * Mount wrapper for the retrieval field, on the VoiceVisual pattern: a solid
 * SVG still paints first, the WebGL scene mounts after idle only when WebGL is
 * available, data saver is off and decorative motion is on, and it parks
 * whenever it is off-screen or the tab is hidden.
 *
 * `stage` (0–3) is forwarded to the scene so the artwork follows whichever
 * stage of the retrieval loop the copy beside it is describing.
 */
export function RagVisual({ stage = 0, className = "" }: { stage?: number; className?: string }) {
  const prefs = usePrefs();
  const { resolvedTheme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const allowed = canUse3D(prefs) && prefs.motion;
  useEffect(() => {
    if (!allowed || !inView || mount) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setMount(true), { timeout: 1800 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setMount(true), 900);
    return () => clearTimeout(t);
  }, [allowed, inView, mount]);

  const running = ready && inView && visible && prefs.motion;


  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        className={`absolute inset-0 size-full transition-opacity duration-700 ${mount && ready ? "opacity-0" : "opacity-100"}`}
      >
        {dots
          .filter((d) => d.hit)
          .map((d, i) => (
            <line key={`l${i}`} x1="50" y1="50" x2={d.x} y2={d.y} className="stroke-accent-soft" strokeWidth="0.25" opacity="0.6" />
          ))}
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.hit ? 1.1 : 0.6} className={d.hit ? "fill-accent" : "fill-faint"} />
        ))}
        <polygon points="50,43 57,50 50,57 43,50" className="fill-accent-soft" opacity="0.8" />
      </svg>
      {mount && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <RagScene running={running} onReady={onReady} theme={resolvedTheme ?? "dark"} stage={stage} />
        </div>
      )}
    </div>
  );
}
