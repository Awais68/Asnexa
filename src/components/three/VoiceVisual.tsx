"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { canUse3D, usePrefs } from "@/lib/prefs";

const VoiceScene = dynamic(() => import("./VoiceScene"), { ssr: false });

/**
 * Mount wrapper for the voice waveform scene.
 *
 * A solid CSS still renders first, so the section's largest paint never waits
 * on WebGL; the scene mounts after idle and only when WebGL is available, data
 * saver is off and decorative motion is on. It pauses when it scrolls out of
 * view or the tab is hidden, and the still stays underneath as the fallback
 * for everyone who never gets the scene at all.
 *
 * `stage` is forwarded to the scene, which changes the envelope driving the
 * waveform — so the artwork follows whichever stage of the call the copy
 * beside it is describing.
 */
export function VoiceVisual({ stage = 0, className = "" }: { stage?: number; className?: string }) {
  const prefs = usePrefs();
  // Only a change signal: the colours themselves come from the CSS tokens.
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
      <div
        className={`voice-still transition-opacity duration-700 ${mount && ready ? "opacity-0" : "opacity-100"}`}
      >
        {/* Sixteen solid bars, laid out by CSS custom property. Enough to read
            as a waveform without the scene, and it costs nothing. */}
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className="voice-still__bar" style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>
      {mount && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <VoiceScene
            running={running}
            onReady={onReady}
            theme={resolvedTheme ?? "dark"}
            stage={stage}
          />
        </div>
      )}
    </div>
  );
}
