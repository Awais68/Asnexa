"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { canUse3D, claimScene, usePrefs } from "@/lib/prefs";

const EduConstellationScene = dynamic(() => import("./EduConstellationScene"), { ssr: false });

/**
 * Gate for the education hero's three.js scene, the same rules as the home hero:
 * mounts after idle (never ahead of the LCP photo), only with WebGL, motion on
 * and data saver off, and pauses off screen, in hidden tabs and while the
 * footer scene holds the render loop.
 */
export function EduConstellation() {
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
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      {mount && allowed && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <EduConstellationScene running={running} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
