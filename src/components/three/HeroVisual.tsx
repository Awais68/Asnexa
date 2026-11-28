"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { MotionToggle } from "@/components/MotionToggle";
import { canUse3D, claimScene, usePrefs } from "@/lib/prefs";
import { capabilityNodes } from "./hero-geometry";
import { HeroStill, stillLabelPositions } from "./HeroStill";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const still = stillLabelPositions();

export function HeroVisual() {
  const prefs = usePrefs();
  const wrap = useRef<HTMLDivElement>(null);
  const labels = useRef<Record<string, HTMLElement | null>>({});
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);

  // Visibility gating: pause offscreen and in hidden tabs.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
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

  // Lazy-mount the WebGL scene after the page is idle, never before first paint.
  const allowed = canUse3D(prefs);
  useEffect(() => {
    if (!allowed || !prefs.motion || !inView || mount) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setMount(true), { timeout: 1500 });
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setMount(true), 400);
    return () => clearTimeout(t);
  }, [allowed, prefs.motion, inView, mount]);

  const running = ready && prefs.motion && inView && pageVisible && prefs.activeScene !== "footer";
  const show3D = mount && allowed;

  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div ref={wrap} className="relative aspect-square w-full">
        <div
          aria-hidden="true"
          className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9),rgba(255,255,255,0)_70%)]"
        />
        <div className={`absolute inset-0 transition-opacity duration-700 ${show3D && ready ? "opacity-0" : "opacity-100"}`}>
          <HeroStill />
        </div>
        {show3D && (
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
            <HeroScene running={running} labels={labels} onReady={() => setReady(true)} />
          </div>
        )}

        {/* Readable HTML labels, always upright, outside the canvas */}
        <ul aria-label="Capabilities" className="absolute inset-0 hidden sm:block">
          {capabilityNodes.map((n, i) => (
            <li
              key={n.id}
              ref={(el) => {
                labels.current[n.id] = el;
              }}
              data-front={still[i].front ? "true" : "false"}
              style={{ left: `${still[i].x}%`, top: `${still[i].y}%` }}
              className="node-label absolute -translate-x-1/2 transition-opacity duration-300 data-[front=false]:opacity-60"
            >
              <a
                href={n.href}
                className="clay-chip flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[0.78rem] font-semibold text-ink hover:text-violet sm:text-sm"
              >
                <Icon name={n.icon} className="size-3.5 text-violet sm:size-4" />
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {/* Small screens: the same capabilities as a readable wrapped list */}
      <ul aria-label="Capabilities" className="-mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
        {capabilityNodes.map((n) => (
          <li key={n.id}>
            <a
              href={n.href}
              className="clay-chip flex min-h-10 items-center gap-1.5 rounded-full px-3 text-[0.8rem] font-semibold text-ink"
            >
              <Icon name={n.icon} className="size-3.5 text-violet" />
              {n.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-end gap-3">
        {prefs.ready && !allowed && (
          <span className="font-mono text-[0.7rem] text-ink-3">
            {prefs.saveData ? "Static view: data saver on" : !prefs.webgl ? "Static view: WebGL unavailable" : ""}
          </span>
        )}
        <MotionToggle />
      </div>
    </div>
  );
}
