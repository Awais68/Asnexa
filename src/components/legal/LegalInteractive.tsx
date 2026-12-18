"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, FileText, Plus } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { legalChallenges, legalPrinciple, legalSectors, legalSizes, legalStack } from "@/content/pages/legal";
import { s } from "./shapes";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

/* ── The principle (dark). GSAP ScrollTrigger scrubs a document along the
      matter line and lights each stage as it passes; at "Privilege" the
      document turns brass, the moment a lawyer takes over. ───────────── */
export function LegalPrinciple() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const dots = gsap.utils.toArray<HTMLElement>("[data-pr='dot']");
        const doc = "[data-pr='doc']";
        const lit = dots.map(() => false);
        gsap.set(dots, { scale: 0.5, backgroundColor: "#1b2854" });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-pr='track']",
            start: "top 75%",
            end: "bottom 40%",
            scrub: 0.6,
            onUpdate: (self) => {
              dots.forEach((dot, i) => {
                const on = self.progress >= i / (dots.length - 1) - 0.02;
                if (on === lit[i]) return;
                lit[i] = on;
                gsap.to(dot, {
                  scale: on ? 1 : 0.5,
                  backgroundColor: on ? (i >= 2 ? "#d9b26a" : "#3fe0ff") : "#1b2854",
                  duration: 0.4,
                  ease: on ? "back.out(3)" : "power2.out",
                });
              });
            },
          },
        });
        tl.fromTo("[data-pr='rail']", { scaleX: 0 }, { scaleX: 1 }, 0)
          .fromTo(doc, { left: "0%", rotate: -8 }, { left: "100%", rotate: 8 }, 0)
          // From the privilege stage on, a person holds the file.
          .fromTo(doc, { color: "#3fe0ff" }, { color: "#d9b26a", duration: 0.05 }, 0.48);
      }, root);
      return () => ctx.revert();
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-pr='stage']", {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: "[data-pr='track']", start: "top 85%", once: true },
        });
        gsap.from("[data-pr='fact']", {
          scale: 0.85,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: "[data-pr='facts']", start: "top 88%", once: true },
        });
        gsap.from("[data-pr='hex']", {
          rotate: -90,
          scale: 0.4,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: "[data-pr='hex']", start: "top 85%", once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="lg-principle" className="theme-dark relative isolate overflow-hidden bg-[#070b18] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 size-[34rem] rounded-full bg-[#d9b26a]/10 blur-[120px]" />
      <div aria-hidden="true" className="absolute -left-40 bottom-0 -z-10 size-[30rem] rounded-full bg-[#0a7490]/20 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <p className="font-mono text-eyebrow font-medium uppercase text-[#d9b26a]">{legalPrinciple.eyebrow}</p>
        <h2 id="lg-principle" className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.06] tracking-[-0.02em] text-balance sm:text-6xl">
          {legalPrinciple.title}
        </h2>
        {/* Technique 2: a hexagonal seal whose shape-outside and clip-path
            match, so the short lead wraps its slanted edges. lg only. */}
        <div className="mt-8 max-w-3xl">
          <span aria-hidden="true" data-pr="hex" className={s.hex}>
            §
          </span>
          <p className="pt-3 text-lg leading-relaxed text-muted">{legalPrinciple.lead}</p>
        </div>
        <div className="clear-both" />

        <div data-pr="track" className="relative mt-16">
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[1.15rem] hidden h-px bg-white/10 md:block" />
          <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[1.15rem] hidden md:block">
            <div data-pr="rail" className="h-[2px] origin-left bg-[#d9b26a]/70" />
            <span
              data-pr="doc"
              className="lglass absolute -top-[1.1rem] flex size-9 -translate-x-1/2 items-center justify-center rounded-lg text-accent"
              style={{ left: "100%" }}
            >
              <FileText className="size-4" />
            </span>
          </div>
          <ol className="grid gap-5 md:grid-cols-5">
            {legalPrinciple.stages.map((st, i) => (
              <li key={st.k} data-pr="stage" className="relative md:text-center">
                <span
                  data-pr="dot"
                  aria-hidden="true"
                  className={`relative z-10 block size-[0.8rem] translate-y-[0.75rem] rounded-full ring-4 ring-[#070b18] md:mx-auto ${i >= 2 ? "bg-[#d9b26a]" : "bg-accent"}`}
                />
                <div className={`lglass mt-8 h-[calc(100%-2.75rem)] p-6 text-left ${s.folio}`}>
                  <p className={`font-mono text-xs ${i >= 2 ? "text-[#d9b26a]" : "text-accent"}`}>
                    {st.k} · {i >= 2 ? "Lawyer" : "Software"}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium">{st.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl data-pr="facts" className="mt-14 grid gap-4 sm:grid-cols-3">
          {legalPrinciple.facts.map((f) => (
            <div key={f.label} data-pr="fact" className={`lglass flex flex-col items-center px-6 pb-7 pt-9 text-center ${s.tab}`}>
              <dt className="order-2 mt-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-faint">{f.label}</dt>
              <dd className="order-1 font-display text-4xl font-medium text-accent">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Challenges: a vertical index (glass pill shared via layoutId) beside a
      dark case card. The card's "review" strip re-types its signal line and
      its highlight bar wipes in on each change. ─────────────────────────── */
export function LegalChallenges() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = legalChallenges.items;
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
    <section aria-labelledby="lg-challenges" className={`relative bg-bg py-24 sm:py-32 ${s.seamTop}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="lg-challenges" eyebrow={legalChallenges.eyebrow} title={legalChallenges.title} />

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          <LayoutGroup id="lg-challenges">
            <div
              role="tablist"
              aria-label="Legal challenges"
              aria-orientation="vertical"
              onKeyDown={onKey}
              className="lglass flex gap-1 overflow-x-auto rounded-[1.5rem] p-1.5 [scrollbar-width:none] lg:flex-col lg:overflow-visible"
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
                    className={`relative min-h-12 shrink-0 rounded-2xl px-5 text-left text-sm font-medium transition-colors ${on ? "text-on-accent" : "text-muted hover:text-text"}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="lg-challenge-pill"
                        transition={reduce ? { duration: 0 } : spring}
                        className="absolute inset-0 rounded-2xl bg-accent-2"
                      />
                    )}
                    <span className="relative flex items-center whitespace-nowrap lg:whitespace-normal">
                      <span className="mr-3 font-mono text-xs opacity-70">{String(i + 1).padStart(2, "0")}</span>
                      {it.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={active}
                initial={reduce ? false : { opacity: 0, y: 20, rotateX: 6 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: reduce ? 0 : 0.45, ease }}
                style={{ transformPerspective: 1200 }}
                className={`theme-dark relative flex h-full min-h-[24rem] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-[#0d1530] p-8 text-text sm:p-10 ${s.folio}`}
              >
                <div aria-hidden="true" className="ent-grid absolute inset-0 -z-0 opacity-40" />
                <div className="relative">
                  <p className="font-display text-7xl font-medium text-[#d9b26a]">{String(active + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 font-display text-2xl font-medium sm:text-3xl">{item.title}</h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted">{item.body}</p>
                </div>
                <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4">
                  {/* What the system would show for this problem. */}
                  <div aria-hidden="true" className="lglass relative overflow-hidden rounded-xl px-4 py-3 font-mono text-xs text-text">
                    <motion.span
                      initial={reduce ? false : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: reduce ? 0 : 0.8, delay: 0.2, ease }}
                      className="absolute inset-y-0 left-0 w-1 origin-left bg-[#d9b26a]"
                    />
                    <motion.span
                      initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                      animate={{ clipPath: "inset(0 0% 0 0)" }}
                      transition={{ duration: reduce ? 0 : 0.9, delay: 0.25, ease: "linear" }}
                      className="relative inline-block pl-2"
                    >
                      {item.signal}
                    </motion.span>
                  </div>
                  <Link href="/contact" className="lglass inline-flex min-h-12 w-fit items-center gap-2 rounded-full px-6 text-sm font-semibold text-text">
                    Solve this with us <ArrowUpRight aria-hidden="true" className="size-4 text-accent" />
                  </Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Sectors: panels that widen on hover/focus (Framer layout). ────────── */
export function LegalSectors({ images }: { images: ReactNode[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="lg-sectors" className="theme-dark relative isolate overflow-hidden bg-[#0b1129] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute -right-32 bottom-0 -z-10 size-[30rem] rounded-full bg-[#d9b26a]/10 blur-[120px]" />
      <div className="mx-auto max-w-[96rem] px-5 sm:px-10">
        <SectionHeader id="lg-sectors" eyebrow={legalSectors.eyebrow} title={legalSectors.title} />
        <ul className="mt-14 flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
          {legalSectors.items.map((it, i) => {
            const on = open === i;
            return (
              <motion.li
                key={it.title}
                layout={!reduce}
                transition={spring}
                onMouseEnter={() => setOpen(i)}
                className={`group relative isolate flex min-h-64 overflow-hidden rounded-t-[12rem] rounded-b-[1.5rem] border border-white/10 bg-[#070b18] lg:min-h-0 ${on ? "lg:flex-[3] lg:rounded-t-[1.5rem]" : "lg:flex-1"}`}
              >
                <div aria-hidden="true" className={`absolute inset-0 -z-10 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-50"}`}>
                  {images[i]}
                </div>
                <div aria-hidden="true" className={`absolute inset-0 -z-10 bg-[#070b18] transition-opacity duration-500 ${on ? "opacity-55" : "opacity-70"}`} />
                <button
                  type="button"
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                  aria-expanded={on}
                  className="flex w-full flex-col justify-end p-6 text-left"
                >
                  <span className="font-mono text-xs text-[#d9b26a]">{String(i + 1).padStart(2, "0")}</span>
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

/* ── Business sizes: an accordion that opens one row at a time. ────────── */
export function LegalSizes() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const uid = useId();

  return (
    <section aria-labelledby="lg-sizes" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <SectionHeader id="lg-sizes" eyebrow={legalSizes.eyebrow} title={legalSizes.title} />
        <ul className="mt-12 border-t border-border">
          {legalSizes.items.map((it, i) => {
            const on = open === i;
            return (
              <li key={it.k} className="border-b border-border">
                <h3>
                  <button
                    type="button"
                    id={`${uid}-h${i}`}
                    aria-expanded={on}
                    aria-controls={`${uid}-p${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="group grid w-full grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 py-7 text-left"
                  >
                    <span className="font-mono text-sm text-accent-2-text">{it.k}</span>
                    <span className="font-display text-2xl font-medium text-text transition-colors group-hover:text-accent-2-text sm:text-3xl">
                      {it.title}
                    </span>
                    <motion.span
                      animate={{ rotate: on ? 45 : 0 }}
                      transition={reduce ? { duration: 0 } : spring}
                      className="lglass flex size-10 items-center justify-center rounded-full text-text"
                    >
                      <Plus aria-hidden="true" className="size-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      key="panel"
                      id={`${uid}-p${i}`}
                      role="region"
                      aria-labelledby={`${uid}-h${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.4, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-8 pl-16 text-lg leading-relaxed text-muted">{it.body}</p>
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
export function LegalStack() {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = legalStack.tabs;

  return (
    <section aria-labelledby="lg-stack" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="lg-stack" eyebrow={legalStack.eyebrow} title={legalStack.title} />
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
                  <motion.span layoutId="lg-stack-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-accent-2" />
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
