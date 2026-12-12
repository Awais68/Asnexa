"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Truck } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { transportChallenges, transportFlow, transportSectors, transportStack } from "@/content/pages/transportation";
import { s } from "./shapes";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

/* ── One load, end to end (dark). GSAP ScrollTrigger scrubs a truck along
      the route line and lights each stop as it passes. ─────────────────── */
export function TransportFlow() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    // The driving truck only exists on the horizontal (md+) layout.
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const track = "[data-flow='track']";
        const dots = gsap.utils.toArray<HTMLElement>("[data-flow='dot']");
        const lit = dots.map(() => false);
        gsap.set(dots, { scale: 0.5, backgroundColor: "#1b2854" });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track,
            start: "top 75%",
            end: "bottom 40%",
            scrub: 0.6,
            // Light each stop as the truck reaches it, and dim it on the way back.
            onUpdate: (self) => {
              dots.forEach((dot, i) => {
                const on = self.progress >= i / (dots.length - 1) - 0.02;
                if (on === lit[i]) return;
                lit[i] = on;
                gsap.to(dot, {
                  scale: on ? 1 : 0.5,
                  backgroundColor: on ? "#ffb547" : "#1b2854",
                  duration: 0.4,
                  ease: on ? "back.out(3)" : "power2.out",
                });
              });
            },
          },
        });
        tl.fromTo("[data-flow='rail']", { scaleX: 0 }, { scaleX: 1 }, 0).fromTo("[data-flow='truck']", { left: "0%" }, { left: "100%" }, 0);
      }, root);
      return () => ctx.revert();
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-flow='stop']", {
          y: 36,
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

  return (
    <section ref={root} aria-labelledby="tr-flow" className="theme-dark relative isolate overflow-hidden bg-[#060a16] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -left-40 top-20 -z-10 size-[34rem] rounded-full bg-[#ffb547]/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="tr-flow" eyebrow={transportFlow.eyebrow} title={transportFlow.title} intro={transportFlow.lead} />

        <div data-flow="track" className="relative mt-16">
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[1.15rem] hidden h-px bg-white/10 md:block" />
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[1.15rem] hidden md:block">
            <div data-flow="rail" className={`h-[2px] origin-left ${s.road}`} />
            <span
              data-flow="truck"
              className="lglass absolute -top-[1.05rem] flex size-9 -translate-x-1/2 items-center justify-center rounded-full text-[#ffb547]"
              style={{ left: "100%" }}
            >
              <Truck className="size-4" />
            </span>
          </div>
          <ol className="grid gap-5 md:grid-cols-5">
            {transportFlow.stops.map((st) => (
              <li key={st.k} data-flow="stop" className="relative md:text-center">
                <span
                  data-flow="dot"
                  aria-hidden="true"
                  className="relative z-10 block size-[0.8rem] translate-y-[0.75rem] rounded-full bg-[#ffb547] ring-4 ring-[#060a16] md:mx-auto"
                />
                <div className={`lglass mt-8 h-[calc(100%-2.75rem)] p-6 text-left ${s.notch}`}>
                  <p className="font-mono text-xs text-[#ffb547]">{st.k}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium">{st.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl data-flow="facts" className="mt-14 grid gap-4 sm:grid-cols-3">
          {transportFlow.facts.map((f) => (
            <div key={f.label} data-flow="fact" className={`lglass flex flex-col items-center px-6 py-7 text-center ${s.ticket}`}>
              <dt className="order-2 mt-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-faint">{f.label}</dt>
              <dd className="order-1 font-display text-4xl font-medium text-accent">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Challenges: horizontal tab rail with a shared-layout glass pill, and an
      AnimatePresence panel whose photo wipes in on a clip-path. ────────── */
export function TransportChallenges({ images }: { images: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = transportChallenges.items;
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
    <section aria-labelledby="tr-challenges" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="tr-challenges" eyebrow={transportChallenges.eyebrow} title={transportChallenges.title} />

        <LayoutGroup id="tr-challenges">
          <div
            role="tablist"
            aria-label="Transport challenges"
            onKeyDown={onKey}
            className="lglass mt-12 flex gap-1 overflow-x-auto rounded-[1.5rem] p-1.5 [scrollbar-width:none]"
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
                  className={`relative min-h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-colors ${on ? "text-on-accent" : "text-muted hover:text-text"}`}
                >
                  {on && (
                    <motion.span
                      layoutId="tr-challenge-pill"
                      transition={reduce ? { duration: 0 } : spring}
                      className="absolute inset-0 rounded-full bg-accent-2"
                    />
                  )}
                  <span className="relative whitespace-nowrap">
                    <span className="mr-2 font-mono text-xs opacity-70">{String(i + 1).padStart(2, "0")}</span>
                    {it.title}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="mt-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: reduce ? 0 : 0.4, ease }}
              className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
            >
              <motion.div
                initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: reduce ? 0 : 0.7, ease }}
                className={`relative min-h-72 overflow-hidden rounded-[1.5rem] lg:min-h-[24rem] ${s.notch}`}
              >
                {images[active]}
              </motion.div>
              <div className={`theme-dark flex flex-col justify-center bg-[#0d1530] p-8 text-text sm:p-10 ${s.notch} rounded-[1.5rem]`}>
                <p className="font-display text-6xl font-medium text-[#ffb547]">{String(active + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-display text-2xl font-medium sm:text-3xl">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{item.body}</p>
                <Link href="/contact" className="lglass mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-full px-6 text-sm font-semibold text-text">
                  Solve this with us <ArrowUpRight aria-hidden="true" className="size-4 text-accent" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ── Operators we support: panels that widen on hover/focus (Framer layout). */
export function TransportSectors({ images }: { images: ReactNode[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="tr-sectors" className="theme-dark relative isolate overflow-hidden bg-[#0b1129] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute -right-32 bottom-0 -z-10 size-[30rem] rounded-full bg-[#0a7490]/25 blur-[120px]" />
      <div className="mx-auto max-w-[96rem] px-5 sm:px-10">
        <SectionHeader id="tr-sectors" eyebrow={transportSectors.eyebrow} title={transportSectors.title} />
        <ul className="mt-14 flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
          {transportSectors.items.map((it, i) => {
            const on = open === i;
            return (
              <motion.li
                key={it.title}
                layout={!reduce}
                transition={spring}
                onMouseEnter={() => setOpen(i)}
                className={`group relative isolate flex min-h-64 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#060a16] lg:min-h-0 ${on ? "lg:flex-[3]" : "lg:flex-1"}`}
              >
                <div aria-hidden="true" className={`absolute inset-0 -z-10 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-55"}`}>
                  {images[i]}
                </div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#060a16] via-[#060a16]/70 to-[#060a16]/10" />
                <button
                  type="button"
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                  aria-expanded={on}
                  className="flex w-full flex-col justify-end p-6 text-left"
                >
                  <span className="font-mono text-xs text-[#ffb547]">{String(i + 1).padStart(2, "0")}</span>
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

/* ── Tech stack: tabs with a sliding glass pill and staggered chips. ────── */
export function TransportStack() {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = transportStack.tabs;

  return (
    <section aria-labelledby="tr-stack" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="tr-stack" eyebrow={transportStack.eyebrow} title={transportStack.title} />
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
                  <motion.span layoutId="tr-stack-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-accent-2" />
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
