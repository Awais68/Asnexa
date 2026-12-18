"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { featuredIndustries } from "@/content/industries";
import { preselectService } from "@/lib/brief-store";
import { Photo } from "./Photo";
import { photo } from "@/lib/photos";

/**
 * Featured industries as overlapping portrait cards.
 * - One IntersectionObserver owns the one-time fan-out (a CSS transition on
 *   the transform of each slot — no tween engine is loaded for it).
 * - Motion owns the active card's lift (transform on the inner card).
 * Different elements, so the two libraries never fight over a property.
 */
export function IndustryFan() {
  const items = featuredIndustries;
  const n = items.length;
  const [active, setActive] = useState(2);
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const swipe = useRef<number | null>(null);

  const go = (d: number) => setActive((a) => (a + d + n) % n);

  /* One-time fan-out. This was a GSAP ScrollTrigger tween per slot; it is a
     transition on an inline transform now, played by an observer, so the
     cards fan out exactly as before without the page loading GSAP. */
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const offset = (i: number) => i - (n - 1) / 2;
    const fanned = (i: number) => {
      const o = offset(i);
      return `translate3d(${o * 158}px, ${Math.abs(o) * 14}px, 0) rotate(${o * 3.5}deg)`;
    };
    const slotEls = slots.current.filter((x): x is HTMLDivElement => Boolean(x));

    const settle = () => {
      slotEls.forEach((node, i) => {
        node.style.transition = "";
        node.style.transitionDelay = "";
        node.style.transform = fanned(i);
      });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      settle();
      return () => {
        slotEls.forEach((node) => {
          node.style.transform = "";
        });
      };
    }

    slotEls.forEach((node, i) => {
      const o = offset(i);
      node.style.transition = "transform 1.1s cubic-bezier(0.215, 0.61, 0.355, 1)";
      node.style.transitionDelay = `${Math.abs(o) * 0.05}s`;
      node.style.transform = `translate3d(${o * 26}px, 18px, 0) rotate(${o * 1.2}deg)`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        slotEls.forEach((node, i) => {
          node.style.transform = fanned(i);
        });
      },
      // The old trigger fired when the stage reached 75% of the viewport.
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      slotEls.forEach((node) => {
        node.style.transition = "";
        node.style.transitionDelay = "";
        node.style.transform = "";
      });
    };
  }, [n]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured industries"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      <div
        ref={stage}
        className="relative mx-auto flex justify-center lg:h-[27rem]"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") swipe.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (swipe.current === null) return;
          const dx = e.clientX - swipe.current;
          swipe.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
        style={{ touchAction: "pan-y" }}
      >
        {items.map((ind, i) => {
          const isActive = i === active;
          return (
            <div
              key={ind.slug}
              ref={(el) => {
                slots.current[i] = el;
              }}
              className={`${isActive ? "block" : "hidden lg:block"} w-full max-w-[19rem] lg:absolute lg:left-1/2 lg:top-4 lg:-ml-[7.75rem] lg:w-[15.5rem]`}
              style={{ zIndex: isActive ? 20 : 10 - Math.abs(i - active) }}
            >
              <motion.div
                className={`relative aspect-[3/4] w-full overflow-hidden rounded-[1.6rem] shadow-[0_30px_60px_-30px_rgba(40,20,110,0.55)] ring-1 ring-white/60 ${
                  isActive ? "" : "cursor-pointer"
                }`}
                animate={{ scale: isActive ? 1.07 : 1, y: isActive ? -16 : 0 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 26 }}
                onClick={() => !isActive && setActive(i)}
              >
                <IndustryPhoto slug={ind.slug} chip={ind.sampleChip} active={isActive} />
                <div className="absolute inset-x-0 bottom-0 bg-scrim-strong p-5 pt-10 text-on-photo">
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-white/75">{ind.name}</p>
                  <p className="mt-1 font-display text-2xl font-semibold leading-tight">{ind.useCase.title}</p>
                  {isActive ? (
                    <a
                      href="#start"
                      onClick={() => preselectService(ind.services[0])}
                      className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-ink"
                    >
                      Brief us <ArrowRight aria-hidden="true" className="size-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActive(i);
                      }}
                      className="mt-3 inline-flex min-h-10 items-center rounded-full border border-white/40 px-4 text-sm font-semibold"
                    >
                      View <span className="sr-only">&nbsp;{ind.name}</span>
                    </button>
                  )}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-center gap-4 lg:mt-6">
        <p aria-live="polite" className="max-w-xl text-center text-muted">
          <strong className="text-text">{items[active].name}:</strong> {items[active].useCase.description}
          {items[active].guardrail && (
            <span className="mt-1 block text-sm text-faint">{items[active].guardrail}</span>
          )}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            className="clay-chip inline-flex size-11 items-center justify-center rounded-full text-ink"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
            <span className="sr-only">Previous industry</span>
          </button>
          <div className="flex gap-0.5" aria-label="Choose industry" role="group">
            {items.map((ind, i) => (
              <button
                key={ind.slug}
                type="button"
                aria-pressed={i === active}
                aria-label={ind.name}
                onClick={() => setActive(i)}
                className="group inline-flex size-8 items-center justify-center rounded-full"
              >
                <span className={`block h-2 rounded-full transition-all ${i === active ? "w-6 bg-violet" : "w-2 bg-ink/25 group-hover:bg-ink/45"}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            className="clay-chip inline-flex size-11 items-center justify-center rounded-full text-ink"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
            <span className="sr-only">Next industry</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function IndustryPhoto({ slug, chip, active }: { slug: string; chip: string; active: boolean }) {
  const p = photo(`industry-${slug}`);
  return (
    <div className="absolute inset-0 overflow-hidden bg-plum-2">
      {p && (
        <div className={`absolute inset-0 transition-transform duration-[1200ms] ease-out ${active ? "scale-110" : "scale-100"}`}>
          <Photo photo={p} sizes="(min-width: 1024px) 18rem, 90vw" alt="" />
        </div>
      )}
      <span className="absolute inset-x-4 top-4 truncate rounded-full bg-white/90 px-3 py-1.5 font-mono text-[0.66rem] text-ink-2 shadow-sm backdrop-blur">
        {chip}
      </span>
    </div>
  );
}
