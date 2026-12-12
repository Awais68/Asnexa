"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CircleCheck, House } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { estateChallenges, estateFlow, estateProducts, estateSectors, estateStack } from "@/content/pages/real-estate";
import { s } from "./shapes";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

/* ── One property, end to end (dark). GSAP ScrollTrigger scrubs a house
      marker along a surveyor's line and lights each stage as it passes. ── */
export function EstateFlow() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    // The moving house marker only exists on the horizontal (md+) layout.
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const track = "[data-eflow='track']";
        const dots = gsap.utils.toArray<HTMLElement>("[data-eflow='dot']");
        const lit = dots.map(() => false);
        gsap.set(dots, { scale: 0.5, backgroundColor: "#1b2854" });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track,
            start: "top 75%",
            end: "bottom 40%",
            scrub: 0.6,
            // Light each stop as the house reaches it, and dim it on the way back.
            onUpdate: (self) => {
              dots.forEach((dot, i) => {
                const on = self.progress >= i / (dots.length - 1) - 0.02;
                if (on === lit[i]) return;
                lit[i] = on;
                gsap.to(dot, {
                  scale: on ? 1 : 0.5,
                  backgroundColor: on ? "#ff9e7a" : "#1b2854",
                  duration: 0.4,
                  ease: on ? "back.out(3)" : "power2.out",
                });
              });
            },
          },
        });
        tl.fromTo("[data-eflow='rail']", { scaleX: 0 }, { scaleX: 1 }, 0).fromTo("[data-eflow='house']", { left: "0%" }, { left: "100%" }, 0);
      }, root);
      return () => ctx.revert();
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-eflow='stop']", {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: "[data-eflow='track']", start: "top 85%", once: true },
        });
        gsap.from("[data-eflow='fact']", {
          scale: 0.85,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: "[data-eflow='facts']", start: "top 88%", once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="re-flow" className="theme-dark relative isolate overflow-hidden bg-[#070b14] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -left-40 top-20 -z-10 size-[34rem] rounded-full bg-[#ff9e7a]/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="re-flow" eyebrow={estateFlow.eyebrow} title={estateFlow.title} intro={estateFlow.lead} />

        <div data-eflow="track" className="relative mt-16">
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[1.15rem] hidden h-px bg-white/10 md:block" />
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[1.15rem] hidden md:block">
            <div data-eflow="rail" className={`h-[2px] origin-left ${s.survey}`} />
            <span
              data-eflow="house"
              className="lglass absolute -top-[1.05rem] flex size-9 -translate-x-1/2 items-center justify-center rounded-full text-[#ff9e7a]"
              style={{ left: "100%" }}
            >
              <House className="size-4" />
            </span>
          </div>
          <ol className="grid gap-5 md:grid-cols-5">
            {estateFlow.stops.map((st) => (
              <li key={st.k} data-eflow="stop" className="relative md:text-center">
                <span
                  data-eflow="dot"
                  aria-hidden="true"
                  className="relative z-10 block size-[0.8rem] translate-y-[0.75rem] rounded-full bg-[#ff9e7a] ring-4 ring-[#070b14] md:mx-auto"
                />
                <div className={`lglass mt-8 h-[calc(100%-2.75rem)] p-6 text-left ${s.notch}`}>
                  <p className="font-mono text-xs text-[#ff9e7a]">{st.k}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium">{st.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl data-eflow="facts" className="mt-14 grid gap-4 sm:grid-cols-3">
          {estateFlow.facts.map((f) => (
            <div key={f.label} data-eflow="fact" className={`lglass flex flex-col items-center px-6 py-7 text-center ${s.plot}`}>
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
export function EstateChallenges({ images }: { images: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = estateChallenges.items;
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
    <section aria-labelledby="re-challenges" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="re-challenges" eyebrow={estateChallenges.eyebrow} title={estateChallenges.title} />

        <LayoutGroup id="re-challenges">
          <div
            role="tablist"
            aria-label="Real estate challenges"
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
                      layoutId="re-challenge-pill"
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
                <p className="font-display text-6xl font-medium text-[#ff9e7a]">{String(active + 1).padStart(2, "0")}</p>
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

/* ── Businesses we support: panels that widen on hover/focus (Framer layout). */
export function EstateSectors({ images }: { images: ReactNode[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="re-sectors" className="theme-dark relative isolate overflow-hidden bg-[#0b1129] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute -right-32 bottom-0 -z-10 size-[30rem] rounded-full bg-[#0a7490]/25 blur-[120px]" />
      <div className="mx-auto max-w-[96rem] px-5 sm:px-10">
        <SectionHeader id="re-sectors" eyebrow={estateSectors.eyebrow} title={estateSectors.title} />
        <ul className="mt-14 flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
          {estateSectors.items.map((it, i) => {
            const on = open === i;
            return (
              <motion.li
                key={it.title}
                layout={!reduce}
                transition={spring}
                onMouseEnter={() => setOpen(i)}
                className={`group relative isolate flex min-h-64 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#070b14] lg:min-h-0 ${on ? "lg:flex-[3]" : "lg:flex-1"}`}
              >
                <div aria-hidden="true" className={`absolute inset-0 -z-10 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-55"}`}>
                  {images[i]}
                </div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#070b14] via-[#070b14]/70 to-[#070b14]/10" />
                <button
                  type="button"
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                  aria-expanded={on}
                  className="flex w-full flex-col justify-end p-6 text-left"
                >
                  <span className="font-mono text-xs text-[#ff9e7a]">{String(i + 1).padStart(2, "0")}</span>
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

/* ── Tech stack: tabs with a sliding glass pill and staggered chips, beside a
      house-framed visual that floats on the page's motion layer. ───────── */
export function EstateStack({ image }: { image: ReactNode }) {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = estateStack.tabs;

  return (
    <section aria-labelledby="re-stack" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center">
        <div>
        <SectionHeader id="re-stack" eyebrow={estateStack.eyebrow} title={estateStack.title} intro={estateStack.lead} />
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
                  <motion.span layoutId="re-stack-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-accent-2" />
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
        <div data-reveal className="relative hidden lg:block">
          <div aria-hidden="true" data-float className={`absolute -inset-3 translate-x-3 translate-y-3 bg-[#ff9e7a]/25 ${s.house}`} />
          <div className={`relative aspect-[4/5] overflow-hidden ${s.house}`}>
            <div data-parallax="-6" className="absolute inset-[-8%]">
              {image}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Products: a vertical tab list whose glass indicator slides between
      items (shared layoutId), and a panel that cross-fades with staggered
      points. Dark band over the digital-twin visual. ───────────────────── */
export function EstateProducts({ background }: { background: ReactNode }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = estateProducts.items;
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
    <section aria-labelledby="re-products" className={`theme-dark relative isolate overflow-hidden bg-[#070b14] pb-24 pt-32 text-text sm:pb-32 sm:pt-40 ${s.seamTop}`}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-parallax="-5" className="absolute inset-[-8%] opacity-35">
          {background}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/90 via-[#070b14]/75 to-[#070b14]" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="re-products" eyebrow={estateProducts.eyebrow} title={estateProducts.title} intro={estateProducts.lead} />

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          <LayoutGroup id="re-products">
            <div role="tablist" aria-orientation="vertical" aria-label="Real estate products" onKeyDown={onKey} className="lglass flex flex-col gap-1 rounded-[1.5rem] p-2">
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
                    className={`relative flex min-h-14 items-center gap-4 rounded-2xl px-5 text-left font-medium transition-colors ${on ? "text-text" : "text-muted hover:text-text"}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="re-product-pill"
                        transition={reduce ? { duration: 0 } : spring}
                        className="absolute inset-0 rounded-2xl border border-[#ff9e7a]/40 bg-white/[0.07] shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]"
                      />
                    )}
                    <span className={`relative font-mono text-xs ${on ? "text-[#ff9e7a]" : "opacity-60"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="relative">{it.title}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className={`lglass relative min-h-[20rem] overflow-hidden p-8 sm:p-10 ${s.plot}`}>
            <span aria-hidden="true" className={`absolute inset-x-8 top-0 h-[2px] ${s.survey}`} />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, x: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -16, filter: "blur(4px)" }}
                transition={{ duration: reduce ? 0 : 0.45, ease }}
              >
                <p className="font-display text-6xl font-medium text-[#ff9e7a]/90">{String(active + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-display text-3xl font-medium">{item.title}</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-muted">{item.body}</p>
                <motion.ul
                  className="mt-7 space-y-3"
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: reduce ? 0 : 0.15 } } }}
                >
                  {item.points.map((pt) => (
                    <motion.li
                      key={pt}
                      variants={{ hidden: { opacity: 0, y: reduce ? 0 : 8 }, show: { opacity: 1, y: 0 } }}
                      className="flex items-start gap-3"
                    >
                      <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                      {pt}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
