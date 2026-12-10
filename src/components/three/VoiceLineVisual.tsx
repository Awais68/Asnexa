"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { canUse3D, usePrefs } from "@/lib/prefs";

const VoiceLineScene = dynamic(() => import("./VoiceLineScene"), { ssr: false });

/** Heights of the still's 48 ticks, as a percentage of the figure. */
const STILL = Array.from({ length: 48 }, (_, i) => {
  const p = i / 47;
  // The same two turns the scene draws: caller, a pause, then the agent.
  const caller = p > 0.04 && p < 0.36 ? Math.sin(((p - 0.04) / 0.32) * Math.PI) : 0;
  const agent = p > 0.47 && p < 0.88 ? Math.sin(((p - 0.47) / 0.41) * Math.PI) : 0;
  const grain = 0.55 + ((i * 37) % 11) / 20;
  return Math.round((caller * 0.9 + agent * 0.62) * grain * 64);
});

/**
 * Mount wrapper for the hero's call-trace scene.
 *
 * A solid CSS still renders first, so the hero's largest paint never waits on
 * WebGL; the scene mounts after idle and only when WebGL is available, data
 * saver is off and decorative motion is on. It pauses off screen and in hidden
 * tabs, and the still stays underneath as the figure for everyone who never
 * gets the scene at all.
 */
export function VoiceLineVisual({ className = "" }: { className?: string }) {
  const prefs = usePrefs();
  // Only a change signal: the colours come from the CSS tokens.
  const { resolvedTheme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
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
      const id = w.requestIdleCallback(() => setMount(true), { timeout: 1600 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setMount(true), 700);
    return () => clearTimeout(t);
  }, [allowed, inView, mount]);

  const running = ready && inView && visible && prefs.motion;

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`}>
      <div className={`scope-still transition-opacity duration-700 ${mount && ready ? "opacity-0" : "opacity-100"}`}>
        {STILL.map((h, i) => (
          <span key={i} className="scope-still__tick" style={{ "--h": h } as React.CSSProperties} />
        ))}
      </div>
      {mount && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <VoiceLineScene running={running} onReady={onReady} theme={resolvedTheme ?? "dark"} />
        </div>
      )}
    </div>
  );
}
