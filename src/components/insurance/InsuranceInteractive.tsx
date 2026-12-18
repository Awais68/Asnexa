"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, FileText, Plus } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import {
  insuranceChallenges,
  insuranceFlow,
  insuranceLines,
  insurancePromise,
  insuranceSegments,
  insuranceStack,
} from "@/content/pages/insurance";
import { s } from "./shapes";
import { titleCase } from "@/lib/title-case";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;
const ease = [0.22, 1, 0.36, 1] as const;
const MINT = "#5ef2c2";
const IDLE = "#1d2550";

/* ── One claim, end to end (dark). ScrollTrigger scrubs a claim file along
      the rail and stamps each stage as it passes; a counter tracks stages. */
export function InsuranceFlow() {
  const root = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(insuranceFlow.stops.length);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const dots = gsap.utils.toArray<HTMLElement>("[data-flow='dot']");
        const lit = dots.map(() => false);
        gsap.set(dots, { scale: 0.5, backgroundColor: IDLE });
        setStage(0);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-flow='track']",
            start: "top 75%",
            end: "bottom 40%",
            scrub: 0.6,
            onUpdate: (self) => {
              let n = 0;
              dots.forEach((dot, i) => {
                const on = self.progress >= i / (dots.length - 1) - 0.02;
                if (on) n++;
                if (on === lit[i]) return;
                lit[i] = on;
                gsap.to(dot, { scale: on ? 1 : 0.5, backgroundColor: on ? MINT : IDLE, duration: 0.4, ease: on ? "back.out(3)" : "power2.out" });
              });
              setStage(n);
            },
          },
        });
        tl.fromTo("[data-flow='rail']", { scaleX: 0 }, { scaleX: 1 }, 0)
          .fromTo("[data-flow='file']", { left: "0%" }, { left: "100%" }, 0)
          .fromTo("[data-flow='file']", { rotate: -12 }, { rotate: 12 }, 0);
      }, root);
      return () => {
        ctx.revert();
        setStage(insuranceFlow.stops.length);
      };
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-flow='stop']", {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: "[data-flow='track']", start: "top 85%", once: true },
        });
        gsap.from("[data-flow='fact']", {
          scale: 0.85,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: "[data-flow='facts']", start: "top 88%", once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const total = insuranceFlow.stops.length;

  return (
    <section ref={root} aria-labelledby="in-flow" className="theme-dark relative isolate overflow-hidden bg-[#070b1c] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 size-[34rem] rounded-full bg-[#5ef2c2]/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader id="in-flow" eyebrow={insuranceFlow.eyebrow} title={insuranceFlow.title} intro={insuranceFlow.lead} />
          <p aria-hidden="true" className="lglass hidden rounded-2xl px-5 py-3 font-mono text-sm md:block">
            <span className="text-[#5ef2c2]">{String(stage).padStart(2, "0")}</span>
            <span className="text-faint"> / {String(total).padStart(2, "0")} stages cleared</span>
          </p>
        </div>

        <div data-flow="track" className="relative mt-16">
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[1.15rem] hidden h-px bg-white/10 md:block" />
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[1.15rem] hidden md:block">
            <div data-flow="rail" className="h-[2px] origin-left bg-gradient-to-r from-[#9aa8ff] to-[#5ef2c2]" />
            <span
              data-flow="file"
              className="lglass absolute -top-[1.05rem] flex size-9 -translate-x-1/2 items-center justify-center rounded-xl text-[#5ef2c2]"
              style={{ left: "100%" }}
            >
              <FileText className="size-4" />
            </span>
          </div>
          <ol className="grid gap-5 md:grid-cols-5">
            {insuranceFlow.stops.map((st) => (
              <li key={st.k} data-flow="stop" className="relative md:text-center">
                <span
                  data-flow="dot"
                  aria-hidden="true"
                  className="relative z-10 block size-[0.8rem] translate-y-[0.75rem] rounded-full bg-[#5ef2c2] ring-4 ring-[#070b1c] md:mx-auto"
                />
                <div className={`lglass mt-8 h-[calc(100%-2.75rem)] p-6 text-left ${s.facet}`}>
                  <p className="font-mono text-xs text-[#9aa8ff]">{st.k}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium">{st.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl data-flow="facts" className="mt-14 grid gap-4 sm:grid-cols-3">
          {insuranceFlow.facts.map((f) => (
            <div key={f.label} data-flow="fact" className={`lglass flex flex-col px-6 py-7 ${s.notch}`}>
              <dt className="order-2 mt-2 text-sm text-muted">{f.label}</dt>
              <dd className="order-1 font-display text-4xl font-medium text-[#5ef2c2]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Technique 3: the promise band. The frame is the rectangle minus a
      hexagon (inverted clip-path), so the photo shows only through the cut-out
      and the three promise lines sit inside it. GSAP reveals line by line. */
export function InsurancePromise({ image }: { image: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const p = insurancePromise;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
        tl.from("[data-pr='edge']", { strokeDashoffset: 400, duration: 1.6, ease: "power2.inOut" })
          .from("[data-pr='line']", { y: 24, opacity: 0, filter: "blur(6px)", duration: 0.8, stagger: 0.25, ease: "power3.out" }, "-=1.1")
          .from("[data-pr='foot']", { opacity: 0, duration: 0.6 }, "-=0.2");
        gsap.to("[data-pr='img']", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="in-promise" className="theme-dark relative isolate overflow-hidden bg-[#070b1c] text-text">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-pr="img" className="absolute inset-[-10%]">
            {image}
          </div>
          <div className="absolute inset-0 bg-[#0b1340]/80" />
        </div>
        <div aria-hidden="true" className={s.invertFrame} />
        <svg aria-hidden="true" className={s.invertEdge} viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon
            data-pr="edge"
            points="22,8 78,8 92,50 78,92 22,92 8,50"
            fill="none"
            stroke="#5ef2c2"
            strokeOpacity="0.75"
            strokeWidth="0.15"
            pathLength={400}
            strokeDasharray="400"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="relative mx-auto flex min-h-[32rem] max-w-2xl flex-col items-center justify-center px-8 py-24 text-center">
          <h2 id="in-promise" className="lglass rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#5ef2c2]">
            {titleCase(p.eyebrow)}
          </h2>
          <ul className="mt-8 space-y-5">
            {p.lines.map((l) => (
              <li key={l} data-pr="line" className="font-display text-2xl font-medium leading-snug text-balance sm:text-[1.7rem]">
                {l}
              </li>
            ))}
          </ul>
          <p data-pr="foot" className="mt-10 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint">
            {p.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Challenges: a vertical rail of numbered tabs with a shared-layout
      indicator, and a panel whose photo wipes in on a clip-path. ─────────── */
export function InsuranceChallenges({ images }: { images: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = insuranceChallenges.items;
  const item = items[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = (active + dir + items.length) % items.length;
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <section aria-labelledby="in-challenges" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="in-challenges" eyebrow={insuranceChallenges.eyebrow} title={insuranceChallenges.title} />

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          <LayoutGroup id="in-challenges">
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Insurance challenges"
              onKeyDown={onKey}
              className="flex gap-1 overflow-x-auto border-border [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:border-l"
            >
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
                    className={`relative flex min-h-12 shrink-0 items-center gap-3 rounded-full px-5 text-left text-sm font-medium transition-colors lg:rounded-none lg:rounded-r-2xl lg:py-3 ${on ? "text-text" : "text-muted hover:text-text"}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="in-challenge-indicator"
                        transition={reduce ? { duration: 0 } : spring}
                        className="lglass absolute inset-0 rounded-full lg:rounded-none lg:rounded-r-2xl"
                      >
                        <span className="absolute inset-y-2 -left-px hidden w-[3px] rounded-full bg-gradient-to-b from-[#9aa8ff] to-[#5ef2c2] lg:block" />
                      </motion.span>
                    )}
                    <span className={`relative font-mono text-xs ${on ? "text-accent-2-text" : "opacity-60"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="relative whitespace-nowrap lg:whitespace-normal">{it.title}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: reduce ? 0 : 0.4, ease }}
                className={`theme-dark relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-[1.5rem] text-text ${s.notch}`}
              >
                <motion.div
                  aria-hidden="true"
                  initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
                  animate={{ clipPath: "inset(0 0 0% 0)" }}
                  transition={{ duration: reduce ? 0 : 0.8, ease }}
                  className="absolute inset-0 -z-10"
                >
                  {images[active]}
                </motion.div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#070b1c] via-[#070b1c]/85 to-[#070b1c]/25" />
                <div className="p-8 sm:p-10">
                  <p className="font-display text-6xl font-medium text-[#5ef2c2]">{String(active + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-2xl font-medium sm:text-3xl">{item.title}</h3>
                  <p className="mt-4 max-w-2xl leading-relaxed text-muted">{item.body}</p>
                  <Link href="/contact" className="lglass mt-7 inline-flex min-h-12 w-fit items-center gap-2 rounded-full px-6 text-sm font-semibold text-text">
                    Solve this with us <ArrowUpRight aria-hidden="true" className="size-4 text-[#5ef2c2]" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Lines of business: panels that widen on hover/focus (Framer layout). */
export function InsuranceLines({ images }: { images: ReactNode[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="in-lines" className="theme-dark relative isolate overflow-hidden bg-[#0a0f2a] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-50" />
      <div aria-hidden="true" className="absolute -left-32 bottom-0 -z-10 size-[30rem] rounded-full bg-[#9aa8ff]/15 blur-[120px]" />
      <div className="mx-auto max-w-[96rem] px-5 sm:px-10">
        <SectionHeader id="in-lines" eyebrow={insuranceLines.eyebrow} title={insuranceLines.title} intro={insuranceLines.lead} />
        <ul className="mt-14 flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
          {insuranceLines.items.map((it, i) => {
            const on = open === i;
            return (
              <motion.li
                key={it.title}
                layout={!reduce}
                transition={spring}
                onMouseEnter={() => setOpen(i)}
                className={`group relative isolate flex min-h-64 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#070b1c] lg:min-h-0 ${s.facet} ${on ? "lg:flex-[3]" : "lg:flex-1"}`}
              >
                <div aria-hidden="true" className={`absolute inset-0 -z-10 transition-[opacity,transform] duration-700 ${on ? "scale-105 opacity-100" : "opacity-50"}`}>
                  {images[i]}
                </div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#070b1c] via-[#070b1c]/70 to-[#070b1c]/10" />
                <button
                  type="button"
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                  aria-expanded={on}
                  className="flex w-full flex-col justify-end p-6 text-left"
                >
                  <span className="font-mono text-xs text-[#5ef2c2]">{String(i + 1).padStart(2, "0")}</span>
                  <motion.span
                    layout={!reduce ? "position" : false}
                    className={`mt-2 font-display font-medium break-words hyphens-auto ${on ? "text-xl sm:text-2xl" : "text-xl sm:text-2xl lg:text-lg lg:leading-snug"}`}
                  >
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

/* ── Businesses we support: an accordion of rows with animated height. ── */
export function InsuranceSegments() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const uid = useId();

  return (
    <section aria-labelledby="in-segments" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="in-segments" eyebrow={insuranceSegments.eyebrow} title={insuranceSegments.title} />
        <ul className="mt-12 border-t border-border">
          {insuranceSegments.items.map((it, i) => {
            const on = open === i;
            return (
              <li key={it.title} className="border-b border-border">
                <h3>
                  <button
                    type="button"
                    id={`${uid}-h${i}`}
                    aria-expanded={on}
                    aria-controls={`${uid}-r${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="group grid min-h-20 w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 text-left sm:grid-cols-[5rem_1fr_auto]"
                  >
                    <span className="font-mono text-xs text-accent-2-text">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`font-display text-2xl font-medium transition-colors sm:text-3xl ${on ? "text-text" : "text-muted group-hover:text-text"}`}>
                      {it.title}
                    </span>
                    <motion.span
                      animate={{ rotate: on ? 45 : 0 }}
                      transition={reduce ? { duration: 0 } : spring}
                      className={`flex size-10 items-center justify-center rounded-full border transition-colors ${on ? "border-accent-2 bg-accent-2 text-on-accent" : "border-border text-text"}`}
                    >
                      <Plus aria-hidden="true" className="size-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`${uid}-r${i}`}
                      role="region"
                      aria-labelledby={`${uid}-h${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.4, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-7 pl-16 text-lg leading-relaxed text-muted sm:pl-[6rem]">{it.body}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── Tech stack: tabs with a sliding glass pill and staggered chips. ────── */
export function InsuranceStack() {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = insuranceStack.tabs;

  return (
    <section aria-labelledby="in-stack" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="in-stack" eyebrow={insuranceStack.eyebrow} title={insuranceStack.title} />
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
                {on && <motion.span layoutId="in-stack-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-accent-2" />}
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
