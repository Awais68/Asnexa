"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useMounted } from "@/pf/hooks/use-mounted";

type Review = { quote: string; name: string; role: string; source: string; rating: number };

/**
 * Client reviews carousel. Real reviews only (published on Fiverr and Upwork),
 * each labelled with its source. Slides change by buttons, dots, arrow keys
 * or a horizontal swipe; direction-aware springs make the motion read as
 * movement through a list rather than a fade. Reduced motion swaps the
 * slide for an instant change.
 */
export function Voices({ reviews }: { reviews: Review[] }) {
  const [[index, dir], set] = useState<[number, number]>([0, 0]);
  const reduce = useReducedMotion();
  const mounted = useMounted();
  const r = reviews[index];

  const go = (d: number) => set(([i]) => [(i + d + reviews.length) % reviews.length, d]);
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  return (
    <section aria-labelledby="voices-h" aria-roledescription="carousel" className="section">
      <div className="shell">
        <div data-reveal className="max-w-5xl">
          <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">What do our clients say?</p>
          <h2 id="voices-h" className="mt-3 font-display text-d2 font-medium text-balance text-text">
            What Clients Say About <span className="accent-text">Working With Us</span>
          </h2>
        </div>

        <div
          className="relative mx-auto mt-12 max-w-3xl"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <Quote aria-hidden="true" className="absolute -right-2 -top-6 z-10 size-16 text-accent-2/25 sm:-right-8" />
          <div className="lglass relative min-h-[18rem] overflow-hidden rounded-glass-lg">
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${reviews.length}`}
                variants={{
                  enter: (d: number) => ({ x: reduce ? 0 : d * 120, opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  exit: (d: number) => ({ x: reduce ? 0 : d * -120, opacity: 0 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }}
                drag={mounted && !reduce ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                className="flex cursor-grab flex-col items-center px-6 py-10 text-center active:cursor-grabbing sm:px-14"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent-2 font-display text-sm font-semibold text-on-accent">
                  {r.name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
                </span>
                <div className="mt-4 flex gap-0.5" role="img" aria-label={`Rated ${r.rating} out of 5`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className={`size-4 ${i < r.rating ? "fill-notice text-notice" : "text-line-strong"}`}
                    />
                  ))}
                </div>
                <blockquote className="mt-5 text-lg leading-relaxed text-pretty text-text">“{r.quote}”</blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold text-text">{r.name}</span>
                  <span className="text-sm text-faint">Verified review · {r.source}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-text transition-colors hover:bg-raise-2"
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show review ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => set([i, i > index ? 1 : -1])}
                  className="grid h-11 min-w-6 place-items-center px-2"
                >
                  <motion.span
                    aria-hidden="true"
                    animate={{ width: i === index ? 28 : 8 }}
                    transition={{ type: "spring", stiffness: 500, damping: 32 }}
                    className={`block h-2 rounded-full ${i === index ? "bg-accent-2" : "bg-line-strong"}`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next review"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-text transition-colors hover:bg-raise-2"
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
