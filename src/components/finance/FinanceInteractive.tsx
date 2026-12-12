"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { financeChallenges, financeSectors, financeSignal, financeStack } from "@/content/pages/finance";
import { s } from "./shapes";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;

/* ── Signal pipeline (dark): GSAP ScrollTrigger draws the rail and lights
      each stage as the visitor scrolls through it. ───────────────────────── */
export function FinanceSignal() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-sig='rail']",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-sig='track']", start: "top 80%", end: "bottom 45%", scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-sig='stage']").forEach((el, i) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            delay: i * 0.08,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
          const dot = el.querySelector("[data-sig='dot']");
          if (dot)
            gsap.fromTo(
              dot,
              { scale: 0.4, backgroundColor: "#1b2854" },
              {
                scale: 1,
                backgroundColor: "#3fe0ff",
                ease: "back.out(3)",
                scrollTrigger: { trigger: el, start: "top 70%", toggleActions: "play none none reverse" },
              },
            );
        });
        gsap.from("[data-sig='fact']", {
          scale: 0.85,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: "[data-sig='facts']", start: "top 85%", once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="fin-signal"
      className="theme-dark relative isolate overflow-hidden bg-[#070b1a] py-24 text-text sm:py-32"
    >
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 size-[34rem] rounded-full bg-[#0a7490]/25 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="fin-signal" align="center" eyebrow={financeSignal.eyebrow} title={financeSignal.title} intro={financeSignal.lead} />

        <div data-sig="track" className="relative mt-16">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-white/10 md:block" />
          <div
            aria-hidden="true"
            data-sig="rail"
            className="absolute left-0 right-0 top-[1.15rem] hidden h-px origin-left bg-accent md:block"
          />
          <ol className="grid gap-5 md:grid-cols-4">
            {financeSignal.stages.map((st) => (
              <li key={st.k} data-sig="stage" className="relative">
                <span data-sig="dot" aria-hidden="true" className="relative z-10 block size-[0.8rem] translate-y-[0.75rem] rounded-full bg-accent ring-4 ring-[#070b1a]" />
                <div className={`lglass mt-8 p-6 ${s.notch}`}>
                  <p className="font-mono text-xs text-accent">{st.k}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium">{st.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl data-sig="facts" className="mt-14 grid gap-4 sm:grid-cols-3">
          {financeSignal.facts.map((f) => (
            <div key={f.label} data-sig="fact" className="lglass flex flex-col items-center rounded-full px-6 py-6 text-center">
              <dt className="order-2 mt-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-faint">{f.label}</dt>
              <dd className="order-1 font-display text-4xl font-medium text-accent">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Challenges: vertical tabs, Framer Motion shared-layout indicator and an
      AnimatePresence panel swap. Keyboard: arrow keys move between tabs. ── */
export function FinanceChallenges({ images }: { images: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = financeChallenges.items;
  const item = items[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (active + dir + items.length) % items.length;
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <section aria-labelledby="fin-challenges" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="fin-challenges" eyebrow={financeChallenges.eyebrow} title={financeChallenges.title} />
        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <LayoutGroup id="fin-challenges">
            <div role="tablist" aria-orientation="vertical" aria-label="Finance challenges" onKeyDown={onKey} className="flex flex-col border-l border-border">
              {items.map((it, i) => {
                const on = i === active;
                return (
                  <button
                    key={it.title}
                    id={`${uid}-tab-${i}`}
                    role="tab"
                    type="button"
                    aria-selected={on}
                    aria-controls={`${uid}-panel`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    className={`relative flex min-h-12 items-center gap-4 px-5 py-3 text-left transition-colors ${on ? "text-text" : "text-muted hover:text-text"}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="fin-challenge-bar"
                        transition={reduce ? { duration: 0 } : spring}
                        className="absolute -left-px inset-y-1 w-[3px] rounded-full bg-accent-2"
                      />
                    )}
                    <span className="font-mono text-xs text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-medium">{it.title}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="relative min-h-[20rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`theme-dark relative isolate overflow-hidden bg-[#121c3c] p-8 text-text sm:p-10 ${s.notch}`}
              >
                {/* Soft photo behind the copy: blurred, faded and scrimmed so the text keeps full contrast. */}
                <div aria-hidden="true" className="absolute inset-0 -z-10">
                  <div className="absolute inset-[-6%] scale-105 opacity-45 blur-[6px]">{images[active]}</div>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#121c3c]/95 via-[#121c3c]/80 to-[#121c3c]/45" />
                </div>
                <p className="font-display text-6xl font-medium text-accent">{String(active + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-display text-2xl font-medium sm:text-3xl">{item.title}</h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{item.body}</p>
                <Link
                  href="/contact"
                  className="lglass mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-text"
                >
                  Solve this with us <ArrowUpRight aria-hidden="true" className="size-4 text-accent" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Sub-sectors: flex panels that widen on hover/focus (Framer layout). ── */
export function FinanceSectors({ images }: { images: ReactNode[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="fin-sectors" className="theme-dark relative isolate overflow-hidden bg-[#0c1330] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute -left-32 bottom-0 -z-10 size-[30rem] rounded-full bg-[#5a33d6]/25 blur-[120px]" />
      <div className="mx-auto max-w-[96rem] px-5 sm:px-10">
        <SectionHeader id="fin-sectors" eyebrow={financeSectors.eyebrow} title={financeSectors.title} align="center" />
        <ul className="mt-14 flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
          {financeSectors.items.map((it, i) => {
            const on = open === i;
            return (
              <motion.li
                key={it.title}
                layout={!reduce}
                transition={spring}
                onMouseEnter={() => setOpen(i)}
                className={`group relative isolate flex min-h-64 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#070b1a] lg:min-h-0 ${on ? "lg:flex-[3]" : "lg:flex-1"}`}
              >
                <div aria-hidden="true" className={`absolute inset-0 -z-10 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-60"}`}>
                  {images[i]}
                </div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#070b1a] via-[#070b1a]/70 to-[#070b1a]/10" />
                <button
                  type="button"
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                  aria-expanded={on}
                  className="flex w-full flex-col justify-end p-6 text-left"
                >
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <motion.span layout={!reduce ? "position" : false} className={`mt-2 font-display font-medium break-words hyphens-auto ${on ? "text-xl sm:text-2xl" : "text-xl sm:text-2xl lg:text-lg lg:leading-snug"}`}>
                    {it.title}
                  </motion.span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.span
                        key="body"
                        initial={reduce ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, delay: reduce ? 0 : 0.12 }}
                        className="mt-3 max-w-md text-sm leading-relaxed text-muted"
                      >
                        {it.body}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── Tech stack tabs with a sliding glass pill and staggered chips. ─────── */
export function FinanceStack() {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = financeStack.tabs;

  return (
    <section aria-labelledby="fin-stack" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="fin-stack" eyebrow={financeStack.eyebrow} title={financeStack.title} />
        <div role="tablist" aria-label="Technology layers" className="lglass mt-10 inline-flex max-w-full flex-wrap gap-1 rounded-[1.5rem] p-1.5">
          {tabs.map((t, i) => {
            const on = tab === i;
            return (
              <button
                key={t.label}
                id={`${uid}-t${i}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`${uid}-p`}
                onClick={() => setTab(i)}
                className={`relative min-h-11 rounded-full px-5 text-sm font-medium transition-colors ${on ? "text-on-accent" : "text-muted hover:text-text"}`}
              >
                {on && (
                  <motion.span
                    layoutId="fin-stack-pill"
                    transition={reduce ? { duration: 0 } : spring}
                    className="absolute inset-0 -z-0 rounded-full bg-accent-2"
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </div>
        <div id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t${tab}`} className="mt-8 min-h-[7rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={tab}
              className="flex flex-wrap gap-3"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.035 } } }}
            >
              {tabs[tab].items.map((name) => (
                <motion.li
                  key={name}
                  variants={{ hidden: { opacity: 0, y: reduce ? 0 : 10, scale: reduce ? 1 : 0.94 }, show: { opacity: 1, y: 0, scale: 1 } }}
                  whileHover={reduce ? undefined : { y: -3 }}
                  className="rounded-full border border-border bg-panel px-5 py-2.5 text-sm font-medium text-text shadow-[var(--shadow-glass)]"
                >
                  {name}
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
