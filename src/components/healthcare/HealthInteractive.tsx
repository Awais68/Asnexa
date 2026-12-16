"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { healthcareChallenges, healthcareOrgs, healthcareRecord, healthcareSettings, healthcareStack } from "@/content/pages/healthcare";
import { ECG_BEAT, MINT, s } from "./shapes";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

/* Five beats across a 500-wide box, spikes at x = 50, 150 … 450, so each
   spike sits over the centre of one of the five step columns. */
const TRACE = `M0,40 h20 ${ECG_BEAT} ${ECG_BEAT} ${ECG_BEAT} ${ECG_BEAT} ${ECG_BEAT}`;

/* ── The record, end to end (dark). Technique 4 frames the statement between
      two floats; below, GSAP ScrollTrigger draws an ECG trace across the five
      steps and lights each one as its beat is drawn. ─────────────────────── */
export function HealthRecord({ capture }: { capture: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const c = healthcareRecord;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const path = root.current?.querySelector<SVGPathElement>("[data-rec='trace']");
        if (!path) return;
        const len = path.getTotalLength();
        const dots = gsap.utils.toArray<HTMLElement>("[data-rec='dot']");
        const lit = dots.map(() => false);
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.set(dots, { scale: 0.5, backgroundColor: "#1b2854" });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-rec='track']",
            start: "top 75%",
            end: "bottom 45%",
            scrub: 0.6,
            onUpdate: (self) => {
              dots.forEach((dot, i) => {
                const on = self.progress >= (i * 100 + 50) / 520;
                if (on === lit[i]) return;
                lit[i] = on;
                gsap.to(dot, {
                  scale: on ? 1 : 0.5,
                  backgroundColor: on ? MINT : "#1b2854",
                  boxShadow: on ? "0 0 0 6px rgb(79 227 193 / 0.18)" : "0 0 0 0 rgb(79 227 193 / 0)",
                  duration: 0.4,
                  ease: on ? "back.out(3)" : "power2.out",
                });
              });
            },
          },
        });
      }, root);
      return () => ctx.revert();
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-rec='end']", {
          opacity: 0,
          x: (i) => (i === 0 ? -60 : 60),
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-rec='squeeze']", start: "top 80%", once: true },
        });
        gsap.from("[data-rec='statement']", {
          opacity: 0,
          y: 24,
          duration: 0.9,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-rec='squeeze']", start: "top 80%", once: true },
        });
        gsap.from("[data-rec='step']", {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: "[data-rec='track']", start: "top 85%", once: true },
        });
        gsap.from("[data-rec='badge']", {
          scale: 0.85,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: "[data-rec='badges']", start: "top 88%", once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="hc-record" className="theme-dark relative isolate overflow-hidden bg-[#050b18] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 size-[34rem] rounded-full bg-[#4fe3c1]/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="hc-record" eyebrow={c.eyebrow} title={c.title} />

        {/* Technique 4: two floats, each with a polygon shape-outside, so the
            statement fills the space between them. Below lg the floats are
            hidden and the plain labels row stands in for them. */}
        <div data-rec="squeeze" className={`mt-14 ${s.squeeze}`}>
          <div data-rec="end" aria-hidden="true" className={s.squeezeL}>
            <div className="absolute inset-0 -z-10 opacity-35 mix-blend-screen">{capture}</div>
            <p className="font-display text-2xl font-medium text-text">{c.ends.capture.title}</p>
            <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#3fe0ff]">{c.ends.capture.note}</p>
          </div>
          <div data-rec="end" aria-hidden="true" className={s.squeezeR}>
            <p className="font-display text-2xl font-medium text-[#4fe3c1]">{c.ends.decide.title}</p>
            <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#4fe3c1]/80">{c.ends.decide.note}</p>
          </div>
          <p data-rec="statement" className="pt-10 text-center font-display text-xl font-medium leading-relaxed text-text sm:text-2xl lg:pt-14">
            {c.statement}
          </p>
        </div>
        <p aria-hidden="true" className="mt-6 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] lg:hidden">
          <span className="text-[#3fe0ff]">{c.ends.capture.title} →</span>
          <span className="text-[#4fe3c1]">→ {c.ends.decide.title}</span>
        </p>

        <div data-rec="track" className="relative mt-20">
          <svg aria-hidden="true" viewBox="0 0 500 60" preserveAspectRatio="none" className="absolute inset-x-0 -top-2 hidden h-14 w-full md:block" fill="none">
            <path d={TRACE} stroke="rgb(255 255 255 / 0.08)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path data-rec="trace" d={TRACE} stroke={MINT} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="grid gap-5 md:grid-cols-5">
            {c.steps.map((st) => (
              <li key={st.k} data-rec="step" className="relative md:text-center">
                <span data-rec="dot" aria-hidden="true" className="relative z-10 block size-[0.85rem] translate-y-[2.6rem] rounded-full bg-[#4fe3c1] ring-4 ring-[#050b18] md:mx-auto" />
                <div className={`lglass mt-16 h-[calc(100%-4rem)] p-6 text-left ${s.tag}`}>
                  <p className="font-mono text-xs text-[#4fe3c1]">{st.k}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium">{st.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl data-rec="badges" className="mt-14 grid gap-4 sm:grid-cols-3">
          {c.badges.map((b) => (
            <div key={b.label} data-rec="badge" className="lglass flex items-center gap-5 rounded-[1.5rem] px-6 py-5">
              <dd className="flex size-16 shrink-0 items-center justify-center rounded-full border border-[#4fe3c1]/40 font-display text-lg font-medium text-[#4fe3c1]">
                {b.value}
              </dd>
              <dt className="text-sm leading-snug text-muted">{b.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Challenges: a vertical tab list with a shared-layout indicator, and an
      AnimatePresence panel whose photo opens on a circular clip-path, like a
      scope coming into focus. ─────────────────────────────────────────────── */
export function HealthChallenges({ images }: { images: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = healthcareChallenges.items;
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
    <section aria-labelledby="hc-challenges" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="hc-challenges" eyebrow={healthcareChallenges.eyebrow} title={healthcareChallenges.title} />

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <LayoutGroup id="hc-challenges">
            <div
              role="tablist"
              aria-label="Healthcare delivery challenges"
              aria-orientation="vertical"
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
                    className={`relative min-h-12 shrink-0 rounded-full px-5 text-left text-sm font-medium transition-colors lg:rounded-none lg:py-4 lg:pl-7 ${
                      on ? "text-on-accent lg:text-text" : "text-muted hover:text-text"
                    }`}
                  >
                    {on && (
                      <>
                        <motion.span layoutId="hc-ch-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-accent-2 lg:hidden" />
                        <motion.span
                          layoutId="hc-ch-bar"
                          transition={reduce ? { duration: 0 } : spring}
                          className="absolute inset-y-2 -left-px hidden w-[3px] rounded-full bg-gradient-to-b from-[#4fe3c1] to-accent-2 lg:block"
                        />
                        <motion.span
                          layoutId="hc-ch-glow"
                          transition={reduce ? { duration: 0 } : spring}
                          className="absolute inset-0 hidden bg-gradient-to-r from-accent-2/10 to-transparent lg:block"
                        />
                      </>
                    )}
                    <span className="relative whitespace-nowrap lg:whitespace-normal">
                      <span className="mr-3 font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                      {it.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: reduce ? 0 : 0.4, ease }}
                className="relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-[2rem]"
              >
                <motion.div
                  aria-hidden="true"
                  initial={reduce ? false : { clipPath: "circle(0% at 70% 30%)" }}
                  animate={{ clipPath: "circle(150% at 70% 30%)" }}
                  transition={{ duration: reduce ? 0 : 0.9, ease }}
                  className="absolute inset-0 -z-10"
                >
                  {images[active]}
                </motion.div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#050b18] via-[#050b18]/40 to-transparent" />
                <div className={`theme-dark m-4 bg-[#08122a]/90 p-7 text-text backdrop-blur-md sm:m-6 sm:p-9 ${s.tag}`}>
                  <p className="font-display text-5xl font-medium text-[#4fe3c1]">{String(active + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-2xl font-medium sm:text-3xl">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{item.body}</p>
                  <Link href="/contact" className="lglass mt-7 inline-flex min-h-12 w-fit items-center gap-2 rounded-full px-6 text-sm font-semibold text-text">
                    Solve this with us <ArrowUpRight aria-hidden="true" className="size-4 text-[#4fe3c1]" />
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

/* ── Organisations: three arched photo cards that lift and reveal on hover. */
export function HealthOrgs({ images }: { images: ReactNode[] }) {
  const reduce = useReducedMotion();
  const c = healthcareOrgs;
  return (
    <section aria-labelledby="hc-orgs" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="hc-orgs" eyebrow={c.eyebrow} title={c.title} align="center" />
        <motion.ul
          className="mt-14 grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.12 } } }}
        >
          {c.items.map((it, i) => (
            <motion.li
              key={it.title}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    type: "spring",
                    stiffness: 200,
                    damping: 24,
                    // The server's hidden offset must snap to zero for reduced motion.
                    y: reduce ? { duration: 0 } : undefined,
                  },
                },
              }}
              whileHover={reduce ? undefined : { y: -10 }}
              className={`group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden p-7 text-white ${s.arch}`}
            >
              <div aria-hidden="true" className="absolute inset-0 -z-10 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.07]">
                {images[i]}
              </div>
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#050b18] via-[#050b18]/45 to-transparent" />
              <span className="font-mono text-xs text-[#4fe3c1]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-2xl font-medium">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80 transition-all duration-500 md:max-h-0 md:opacity-0 md:group-focus-within:max-h-40 md:group-focus-within:opacity-100 md:group-hover:max-h-40 md:group-hover:opacity-100">
                {it.body}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ── Care settings: panels that widen on hover/focus (Framer layout). ────── */
export function HealthSettings({ images }: { images: ReactNode[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  const c = healthcareSettings;

  return (
    <section aria-labelledby="hc-settings" className="theme-dark relative isolate overflow-hidden bg-[#0a1430] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute -right-32 bottom-0 -z-10 size-[30rem] rounded-full bg-[#4fe3c1]/15 blur-[120px]" />
      <div className="mx-auto max-w-[96rem] px-5 sm:px-10">
        <SectionHeader id="hc-settings" eyebrow={c.eyebrow} title={c.title} intro={c.lead} />
        <ul className="mt-14 flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
          {c.items.map((it, i) => {
            const on = open === i;
            return (
              <motion.li
                key={it.title}
                layout={!reduce}
                transition={spring}
                onMouseEnter={() => setOpen(i)}
                className={`group relative isolate flex min-h-64 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#050b18] lg:min-h-0 ${on ? "lg:flex-[3]" : "lg:flex-1"}`}
              >
                <div aria-hidden="true" className={`absolute inset-0 -z-10 transition-opacity duration-500 ${on ? "opacity-100" : "opacity-55"}`}>
                  {images[i]}
                </div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#050b18] via-[#050b18]/65 to-[#050b18]/5" />
                <button type="button" onFocus={() => setOpen(i)} onClick={() => setOpen(i)} aria-expanded={on} className="flex w-full flex-col justify-end p-6 text-left">
                  <span className="font-mono text-xs text-[#4fe3c1]">{String(i + 1).padStart(2, "0")}</span>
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
export function HealthStack() {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = healthcareStack.tabs;

  return (
    <section aria-labelledby="hc-stack" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="hc-stack" eyebrow={healthcareStack.eyebrow} title={healthcareStack.title} />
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
                {on && <motion.span layoutId="hc-stack-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-accent-2" />}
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
        <Link href="/platform/stack" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-text px-6 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5">
          View all tech stack <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
