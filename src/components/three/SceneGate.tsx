"use client";

import { useEffect, useRef, useState } from "react";
import { canUse3D, claimScene, usePrefs } from "@/lib/prefs";

/**
 * Shared gate for a hero's three.js scene. The same rules the industry heroes
 * follow (see FinanceLedger): the canvas mounts after idle so it never competes
 * with the LCP photo, only with WebGL, motion on and data saver off, and the
 * render loop pauses off screen, in hidden tabs and while the footer scene
 * holds the loop.
 *
 * The scene is passed as a render prop so each page can keep its own
 * `dynamic(() => import(...), { ssr: false })` at module level.
 */
export function SceneGate({
  render,
  fallback,
  className = "pointer-events-none absolute inset-0",
}: {
  render: (running: boolean, onReady: () => void) => React.ReactNode;
  /** Static stand-in shown whenever the 3D scene is not allowed (reduced motion, no WebGL, data saver). */
  fallback?: React.ReactNode;
  className?: string;
}) {
  const prefs = usePrefs();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    const onVis = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    if (inView) claimScene("hero");
  }, [inView]);

  const allowed = canUse3D(prefs) && prefs.motion;
  useEffect(() => {
    if (!allowed || !inView || mount) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setMount(true), { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setMount(true), 400);
    return () => clearTimeout(t);
  }, [allowed, inView, mount]);

  const running = ready && allowed && inView && pageVisible && prefs.activeScene !== "footer";

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {fallback && prefs.ready && !allowed && fallback}
      {mount && allowed && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          {render(running, () => setReady(true))}
        </div>
      )}
    </div>
  );
}
