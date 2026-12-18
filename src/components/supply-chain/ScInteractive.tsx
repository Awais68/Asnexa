"use client";

import { useMounted } from "@/pf/hooks/use-mounted";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Minus, Package, Plus } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { scChallenges, scFlow, scRange, scSectors, scStack } from "@/content/pages/supply-chain";
import { s } from "./shapes";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

/* ── One order, end to end (dark). GSAP ScrollTrigger scrubs a parcel along
      the conveyor and lights each SCOR stage as it passes. ─────────────── */
export function ScFlow() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-flow='card']");
        const lit = cards.map(() => false);
        gsap.set(cards, { opacity: 0.45 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-flow='track']",
            start: "top 70%",
            end: "bottom 45%",
            scrub: 0.6,
            onUpdate: (self) => {
              cards.forEach((card, i) => {
                const on = self.progress >= i / (cards.length - 1) - 0.03;
                if (on === lit[i]) return;
                lit[i] = on;
                gsap.to(card, { opacity: on ? 1 : 0.45, y: on ? -6 : 0, duration: 0.45, ease: "power2.out" });
              });
            },
          },
        });
        tl.fromTo("[data-flow='belt']", { scaleX: 0 }, { scaleX: 1 }, 0)
          .fromTo("[data-flow='parcel']", { left: "0%" }, { left: "100%" }, 0)
          .fromTo("[data-flow='parcel'] svg", { rotate: 0 }, { rotate: 720 }, 0);
      }, root);
      return () => ctx.revert();
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-flow='stop']", {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-flow='track']", start: "top 85%", once: true },
        });
        gsap.from("[data-flow='fact']", {
          rotateX: -70,
          opacity: 0,
          transformOrigin: "50% 0%",
          stagger: 0.12,
          duration: 0.8,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: "[data-flow='facts']", start: "top 88%", once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="sc-flow" className="theme-dark relative isolate overflow-hidden bg-[var(--sc-night)] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-70" />
      <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 size-[34rem] rounded-full bg-[var(--sc)]/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="sc-flow" eyebrow={scFlow.eyebrow} title={scFlow.title} intro={scFlow.lead} />

        <div data-flow="track" className="relative mt-16">
          <div aria-hidden="true" className="absolute left-[8%] right-[8%] top-[1.15rem] hidden h-px bg-white/10 lg:block" />
          <div aria-hidden="true" className="absolute left-[8%] right-[8%] top-[1.15rem] hidden lg:block">
            <div data-flow="belt" className={`h-[2px] origin-left ${s.conveyor}`} />
            <span
              data-flow="parcel"
              className="absolute -top-[1.1rem] flex size-9 -translate-x-1/2 items-center justify-center rounded-lg bg-[var(--sc)] text-[var(--sc-ink)] shadow-[0_0_30px_rgb(94_242_192/0.5)]"
              style={{ left: "100%" }}
            >
              <Package className="size-4" />
            </span>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {scFlow.stops.map((st) => (
              <li key={st.k} data-flow="stop" className="relative">
                <span aria-hidden="true" className="relative z-10 hidden size-3 translate-y-[0.7rem] rounded-sm bg-[var(--sc)] ring-4 ring-[var(--sc-night)] lg:mx-auto lg:block" />
                <div data-flow="card" className={`lglass h-full p-6 lg:mt-8 lg:h-[calc(100%-2.75rem)] ${s.notch}`}>
                  <p className="font-mono text-xs text-[var(--sc)]">{st.k}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium">{st.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl data-flow="facts" className="mt-14 grid gap-4 [perspective:900px] sm:grid-cols-3">
          {scFlow.facts.map((f) => (
            <div key={f.label} data-flow="fact" className={`lglass flex flex-col items-center px-6 py-7 text-center ${s.tag}`}>
              <dt className="order-2 mt-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-faint">{f.label}</dt>
              <dd className="order-1 font-display text-4xl font-medium text-[var(--sc)]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Challenges: a vertical tab list with a shared-layout glass marker, and
      an AnimatePresence panel whose photo opens on a hexagon clip-path. ─── */
export function ScChallenges({ images }: { images: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = scChallenges.items;
  const item = items[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (active + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <section aria-labelledby="sc-challenges" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="sc-challenges" eyebrow={scChallenges.eyebrow} title={scChallenges.title} intro={scChallenges.lead} />

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          <LayoutGroup id="sc-challenges">
            <div role="tablist" aria-orientation="vertical" aria-label="Supply chain challenges" onKeyDown={onKey} className="lglass flex flex-col gap-1 rounded-[1.5rem] p-2">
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
                    className={`relative flex min-h-12 items-center gap-3 rounded-2xl px-4 text-left text-sm font-medium transition-colors ${on ? "text-text" : "text-muted hover:text-text"}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="sc-challenge-marker"
                        transition={reduce ? { duration: 0 } : spring}
                        className="absolute inset-0 rounded-2xl border border-[var(--sc)]/40 bg-[var(--sc)]/10"
                      >
                        <span className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-[var(--sc)]" />
                      </motion.span>
                    )}
                    <span className={`relative font-mono text-xs ${on ? "text-[var(--sc)]" : "opacity-60"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="relative">{it.title}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="relative min-h-[30rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -16 }}
                transition={{ duration: reduce ? 0 : 0.4, ease }}
                className={`theme-dark relative isolate flex h-full min-h-[30rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-[#0a1a22] p-8 text-text sm:p-10 ${s.tag}`}
              >
                <motion.div
                  aria-hidden="true"
                  initial={reduce ? false : { clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%)" }}
                  animate={{ clipPath: "polygon(-20% -20%, 120% -20%, 140% 50%, 120% 120%, -20% 120%, -40% 50%)" }}
                  transition={{ duration: reduce ? 0 : 0.8, ease }}
                  className="absolute inset-0 -z-10"
                >
                  {images[active]}
                </motion.div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06121a] via-[#06121a]/80 to-[#06121a]/20" />
                <p className="font-display text-6xl font-medium text-[var(--sc)]">{String(active + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-2xl font-medium sm:text-3xl">{item.title}</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-muted">{item.body}</p>
                <Link href="/contact" className="lglass mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-full px-6 text-sm font-semibold text-text">
                  Solve this with us <ArrowUpRight aria-hidden="true" className="size-4 text-[var(--sc)]" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Sub-industries: a horizontally scrolling glass rail (native scroll with
      snap, so touch, trackpad and keyboard all work), each card revealing in
      view and tilting toward the pointer with spring-smoothed motion values. */
export function ScSectors({ images }: { images: ReactNode[] }) {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="sc-sectors" className="theme-dark relative isolate overflow-hidden bg-[#071624] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute -left-32 bottom-0 -z-10 size-[30rem] rounded-full bg-[var(--sc)]/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader id="sc-sectors" eyebrow={scSectors.eyebrow} title={scSectors.title} intro={scSectors.lead} />
          <p aria-hidden="true" className="hidden font-mono text-xs uppercase tracking-[0.18em] text-faint md:block">
            Scroll to explore →
          </p>
        </div>
      </div>
      <div
        role="region"
        aria-label="Supply chain sectors"
        tabIndex={0}
        className="mx-auto mt-14 max-w-7xl snap-x snap-mandatory overflow-x-auto px-5 pb-6 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-[var(--sc)] sm:px-10"
      >
        <ul className="flex gap-5 [perspective:900px]">
          {scSectors.items.map((it, i) => (
            <SectorCard key={it.title} index={i} title={it.title} body={it.body} image={images[i]} reduce={Boolean(reduce)} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function SectorCard({ index, title, body, image, reduce }: { index: number; title: string; body: string; image: ReactNode; reduce: boolean }) {
  const mounted = useMounted();
  const showWithoutMotion = mounted && reduce;
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 });

  return (
    <motion.li
      initial={showWithoutMotion ? false : { opacity: 0, y: 30 }}
      animate={showWithoutMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: showWithoutMotion ? 0 : 0.6, delay: showWithoutMotion ? 0 : index * 0.07, ease }}
      style={showWithoutMotion ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      className={`group relative isolate flex h-[22rem] w-[78vw] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#050b14] p-6 sm:w-[19rem] ${s.notch}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 transition-transform duration-700 group-hover:scale-105">
        {image}
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#050b14] via-[#050b14]/60 to-transparent" />
      <span className="font-mono text-xs text-[var(--sc)]">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="mt-2 font-display text-2xl font-medium">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </motion.li>
  );
}

/* ── Businesses we support: an accordion whose panels open with a height
      animation and whose plus icon morphs to a minus. ───────────────────── */
export function ScRange() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();

  return (
    <section aria-labelledby="sc-range" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="sc-range" eyebrow={scRange.eyebrow} title={scRange.title} />
        <ul className="mt-12 divide-y divide-border border-y border-border">
          {scRange.items.map((it, i) => {
            const on = open === i;
            return (
              <li key={it.title}>
                <h3>
                  <button
                    type="button"
                    id={`${uid}-h${i}`}
                    aria-expanded={on}
                    aria-controls={`${uid}-p${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="group grid min-h-20 w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 text-left sm:grid-cols-[5rem_1fr_auto]"
                  >
                    <span className={`font-mono text-sm ${on ? "text-accent-2-text" : "text-faint"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={`font-display text-2xl font-medium transition-colors sm:text-3xl ${on ? "text-text" : "text-muted group-hover:text-text"}`}>{it.title}</span>
                    <span className={`flex size-11 items-center justify-center rounded-full border transition-colors ${on ? "border-accent-2 bg-accent-2 text-on-accent" : "border-border text-text"}`}>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={on ? "minus" : "plus"}
                          initial={reduce ? false : { rotate: -90, opacity: 0 }}
                          animate={{ rotate: 0, opacity: 1 }}
                          exit={reduce ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {on ? <Minus aria-hidden="true" className="size-4" /> : <Plus aria-hidden="true" className="size-4" />}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`${uid}-p${i}`}
                      role="region"
                      aria-labelledby={`${uid}-h${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.4, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-8 pl-[4rem] text-lg leading-relaxed text-muted sm:pl-[6rem]">{it.body}</p>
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
export function ScStack() {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = scStack.tabs;

  return (
    <section aria-labelledby="sc-stack" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="sc-stack" eyebrow={scStack.eyebrow} title={scStack.title} />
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
                {on && <motion.span layoutId="sc-stack-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-accent-2" />}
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
