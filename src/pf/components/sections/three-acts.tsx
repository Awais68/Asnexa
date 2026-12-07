"use client";

import { useEffect, useRef, useState } from "react";
import { m, useInView } from "framer-motion";
import { Inbox, Cable, CircleCheckBig } from "lucide-react";
import { threeActs } from "@/pf/data/site";
import { SectionHeading } from "@/pf/components/section-heading";

const ACT_ICONS = [Inbox, Cable, CircleCheckBig];

const ICON_COLORS = ["#3ddc97", "var(--color-accent)", "#3ddc97"];

export function ThreeActs() {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "-20% 0px" });

  useEffect(() => {
    if (!isInView) return;
    const container = containerRef.current;
    if (!container) return;

    function handleWheel(e: WheelEvent) {
      e.preventDefault();
      setActiveIdx((prev) => {
        if (e.deltaY > 0) return Math.min(prev + 1, threeActs.length - 1);
        return Math.max(prev - 1, 0);
      });
    }

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [isInView]);

  const active = threeActs[activeIdx];
  const Icon = ACT_ICONS[activeIdx];

  return (
    <section id="story" className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="text-center">
          <SectionHeading
            eyebrow="In action"
            title="Watch a Digital FTE take a job"
            align="center"
          />
        </div>

        <div
          ref={containerRef}
          className="relative mx-auto mt-12 max-w-3xl"
        >
          {/* Progress bar */}
          <div className="mb-8 flex items-center justify-center gap-2">
            {threeActs.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                aria-label={`Show act ${i + 1}: ${threeActs[i].act}`}
                aria-current={i === activeIdx}
                className="flex h-11 min-w-11 items-center justify-center rounded-full px-1 transition-colors"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-500 ${
                    i === activeIdx
                      ? "w-10 bg-[var(--color-accent)]"
                      : "w-2 bg-[var(--color-border)] hover:bg-[var(--color-text-faint)]"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Act card */}
          <m.div
            key={active.act}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 sm:p-14"
          >
            <div className="flex flex-col items-center text-center">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent-2)]">
                {active.act}
              </span>
              <h3 className="mt-3 font-display text-3xl font-semibold">
                {active.title}
              </h3>
              <div
                className="my-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]"
                style={{ color: ICON_COLORS[activeIdx] }}
              >
                <Icon className="h-8 w-8" style={{ color: ICON_COLORS[activeIdx] }} />
              </div>
              <p className="mt-2 max-w-xl text-center leading-relaxed text-[var(--color-text-muted)]">
                {active.description}
              </p>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
