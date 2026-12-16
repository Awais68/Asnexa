"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { titleCase } from "@/lib/title-case";
import { screens, type IndustryBuild } from "@/content/industry-pages";
import { useMounted } from "@/pf/hooks/use-mounted";

const spring = { type: "spring", stiffness: 420, damping: 34 } as const;

const panel = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { ...spring, staggerChildren: 0.06, delayChildren: 0.05 } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.18 } },
};
const item = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: spring },
};
const shot = {
  hidden: { opacity: 0, scale: 0.96, rotateX: 8 },
  show: { opacity: 1, scale: 1, rotateX: 0, transition: { type: "spring", stiffness: 160, damping: 22 } },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.2 } },
} as const;

/**
 * "What we build" — dark band with a WAI-ARIA tablist. The active pill is a
 * shared-layout element (layoutId) that glides between tabs; each panel and
 * its product screen enter with a spring and leave through AnimatePresence.
 * Arrow keys, Home and End move between tabs; only the active tab is in the
 * tab order. Every panel's copy is server-rendered via the first state, and
 * each screen appears once on the page.
 */
export function BuildTabs({ builds, industryName }: { builds: IndustryBuild[]; industryName: string }) {
  const [active, setActive] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const mounted = useMounted();
  const reduce = mounted && prefersReducedMotion;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const b = builds[active];
  const s = screens[b.screen];

  const onKey = (e: React.KeyboardEvent) => {
    const last = builds.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="builds-h" className="theme-dark section relative overflow-hidden bg-bg text-text">
      {/* Decorative depth: two blurred solid discs, no colour ramps. */}
      <div aria-hidden="true" className="absolute -right-40 top-10 size-[34rem] rounded-full bg-accent-2/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -left-32 bottom-0 size-[26rem] rounded-full bg-accent/10 blur-3xl" />
      <div className="shell relative">
        <div data-reveal className="max-w-5xl">
          <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">What we build</p>
          <h2 id="builds-h" className="mt-3 font-display text-d2 font-medium text-balance text-text">
            Building AI-Powered {titleCase(industryName)} Solutions With the Latest Technology
          </h2>
        </div>

        <LayoutGroup id={uid}>
          <div
            role="tablist"
            aria-label={`${industryName} solution types`}
            onKeyDown={onKey}
            className="mx-auto mt-10 flex max-w-full gap-2 overflow-x-auto rounded-full p-1.5 lglass-thin w-fit [scrollbar-width:none]"
          >
            {builds.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.label}
                  ref={(n) => {
                    tabs.current[i] = n;
                  }}
                  role="tab"
                  id={`${uid}-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`${uid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${on ? "text-on-accent" : "text-muted hover:text-text"}`}
                >
                  {on && (
                    <motion.span
                      layoutId="build-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-accent-2"
                      transition={reduce ? { duration: 0 } : spring}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div
          role="tabpanel"
          id={`${uid}-panel`}
          aria-labelledby={`${uid}-tab-${active}`}
          className="mt-12 grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={b.label}
              variants={reduce ? undefined : panel}
              initial="hidden"
              animate="show"
              exit="exit"
              className="lglass rounded-glass p-7 sm:p-9"
            >
              <motion.h3 variants={reduce ? undefined : item} className="font-display text-d3 font-medium text-balance text-text">
                {b.title}
              </motion.h3>
              <motion.p variants={reduce ? undefined : item} className="mt-4 leading-relaxed text-muted">
                {b.body}
              </motion.p>
              <ul className="mt-6 space-y-3">
                {b.bullets.map((x) => (
                  <motion.li key={x} variants={reduce ? undefined : item} className="flex items-center gap-3 text-text">
                    <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-accent" />
                    {x}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          <div className="[perspective:1400px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={b.screen}
                variants={reduce ? undefined : shot}
                initial="hidden"
                animate="show"
                exit="exit"
                whileHover={reduce ? undefined : { rotateY: -3, rotateX: 2, scale: 1.01 }}
                className="ind-screen"
              >
                <Image src={s.src} alt={s.alt} fill sizes="(min-width:1024px) 640px, 100vw" className="object-cover object-left-top" />
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
