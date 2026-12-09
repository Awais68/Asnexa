"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { canUse3D, usePrefs } from "@/lib/prefs";

const GlassScene = dynamic(() => import("./GlassScene"), { ssr: false });

/**
 * Static CSS orb renders first (LCP-safe); the WebGL scene mounts after idle,
 * only with motion on, WebGL available and data saver off. Pauses offscreen.
 */
export function GlassVisual({ className = "" }: { className?: string }) {
  const prefs = usePrefs();
  // `resolvedTheme` resolves "system" to the concrete theme, which is what the
  // scene's palette is keyed to. It is only used as a change signal — the
  // colours themselves come from the CSS tokens.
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
      <div className={`glass-orb-still transition-opacity duration-700 ${mount && ready ? "opacity-0" : "opacity-100"}`} />
      {mount && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <GlassScene running={running} onReady={onReady} theme={resolvedTheme ?? "dark"} />
        </div>
      )}
    </div>
  );
}
