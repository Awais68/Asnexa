"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { retailFormats, retailImpact, retailSoftware, retailStack, retailStakeholders } from "@/content/pages/retail";
import { ROSE, s } from "./shapes";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

/* ── Impact (dark): three cited figures. GSAP counts each one up when the row
      scrolls into view; the server HTML already holds the final value. ──── */
export function RetailImpact() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-impact='num']").forEach((el) => {
          const end = Number(el.dataset.value);
          const dec = Number(el.dataset.decimals);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: end,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onUpdate: () => {
              el.textContent = obj.v.toFixed(dec);
            },
          });
        });
        gsap.from("[data-impact='card']", {
          y: 48,
          rotateX: -12,
          opacity: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-impact='row']", start: "top 85%", once: true },
        });
        gsap.from("[data-impact='bar']", {
          scaleX: 0,
          duration: 1.4,
          stagger: 0.14,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-impact='row']", start: "top 80%", once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="rt-impact" className="theme-dark relative isolate overflow-hidden bg-[#0b0716] pt-24 pb-28 text-text sm:pt-32 sm:pb-36">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 size-[34rem] rounded-full bg-[#b9a4ff]/15 blur-[130px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="rt-impact" eyebrow={retailImpact.eyebrow} title={retailImpact.title} intro={retailImpact.lead} />
        <ul data-impact="row" className="mt-16 grid gap-5 [perspective:1200px] md:grid-cols-3">
          {retailImpact.stats.map((st, i) => (
            <li key={st.label} data-impact="card" data-glass className={`lglass glass-distort relative flex flex-col overflow-hidden p-8 ${s.notch}`}>
              <span
                aria-hidden="true"
                data-impact="bar"
                className="absolute inset-x-0 top-0 h-[3px] origin-left"
                style={{ background: i === 1 ? "linear-gradient(90deg,#b9a4ff,#3fe0ff)" : `linear-gradient(90deg,${ROSE},#b9a4ff)` }}
              />
              <p className="font-display text-6xl font-medium tracking-tight">
                {st.prefix}
                <span data-impact="num" data-value={st.value} data-decimals={st.decimals}>
                  {st.value.toFixed(st.decimals)}
                </span>
                {st.suffix}
              </p>
              <p className="mt-4 flex-1 leading-relaxed text-muted">{st.label}</p>
              <a
                href={st.href}
                target="_blank"
                rel="noopener"
                className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint underline-offset-4 hover:text-text hover:underline"
              >
                Source: {st.source}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Software tabs (dark): shared-layout glass pill, panel crossfades with
      AnimatePresence, features stagger in. ─────────────────────────────── */
export function RetailSoftware() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = retailSoftware.tabs;
  const tab = tabs[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <section aria-labelledby="rt-software" className="theme-dark relative isolate overflow-hidden bg-[#140b24] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute -left-40 bottom-0 -z-10 size-[32rem] rounded-full bg-[#ff7aa2]/12 blur-[130px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="rt-software" eyebrow={retailSoftware.eyebrow} title={retailSoftware.title} />

        <LayoutGroup id="rt-software">
          <div role="tablist" aria-label="Retail software" onKeyDown={onKey} className="lglass mt-12 flex gap-1 overflow-x-auto rounded-[1.5rem] p-1.5 [scrollbar-width:none] sm:inline-flex">
            {tabs.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.label}
                  id={`${uid}-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls={`${uid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative min-h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-colors ${on ? "text-[#2a0716]" : "text-muted hover:text-text"}`}
                >
                  {on && (
                    <motion.span layoutId="rt-software-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full" style={{ background: ROSE }} />
                  )}
                  <span className="relative whitespace-nowrap">{t.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="mt-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: reduce ? 0 : 0.4, ease }}
              data-glass
              className="lglass glass-distort grid gap-8 rounded-[1.75rem] p-8 sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center"
            >
              <div>
                <h3 className="font-display text-2xl font-medium sm:text-3xl">{tab.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{tab.body}</p>
              </div>
              <motion.ul
                className="grid gap-3 sm:grid-cols-2"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.06, delayChildren: reduce ? 0 : 0.12 } } }}
              >
                {tab.features.map((f) => (
                  <motion.li
                    key={f}
                    variants={{ hidden: { opacity: 0, x: reduce ? 0 : 14 }, show: { opacity: 1, x: 0 } }}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm"
                  >
                    <CircleCheck aria-hidden="true" className="size-4 shrink-0 text-accent" />
                    {f}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ── Stakeholders: photo panels that widen on hover/focus (Framer layout). ── */
export function RetailStakeholders({ images }: { images: ReactNode[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="rt-who" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-[96rem] px-5 sm:px-10">
        <SectionHeader id="rt-who" eyebrow={retailStakeholders.eyebrow} title={retailStakeholders.title} />
        <ul className="mt-14 flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
          {retailStakeholders.items.map((it, i) => {
            const on = open === i;
            return (
              <motion.li
                key={it.title}
                layout={!reduce}
                transition={spring}
                onMouseEnter={() => setOpen(i)}
                className={`theme-dark group relative isolate flex min-h-72 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b0716] text-text lg:min-h-0 ${on ? "lg:flex-[2.6]" : "lg:flex-1"}`}
              >
                <div aria-hidden="true" className={`absolute inset-0 -z-10 transition-[opacity,transform] duration-700 ${on ? "scale-105 opacity-100" : "opacity-60"}`}>
                  {images[i]}
                </div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b0716] via-[#0b0716]/60 to-transparent" />
                <button
                  type="button"
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                  aria-expanded={on}
                  className="flex w-full flex-col justify-end p-5 text-left"
                >
                  <span className="lglass rounded-2xl p-5">
                    <span className="font-mono text-xs" style={{ color: ROSE }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <motion.span layout={!reduce ? "position" : false} className="mt-1 block font-display text-xl font-medium sm:text-2xl">
                      {it.title}
                    </motion.span>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.span
                          key="body"
                          initial={reduce ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: reduce ? 0 : 0.35, ease }}
                          className="block overflow-hidden"
                        >
                          <span className="mt-2 block max-w-md text-sm leading-relaxed text-muted">{it.body}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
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
export function RetailStack() {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = retailStack.tabs;

  return (
    <section aria-labelledby="rt-stack" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="rt-stack" eyebrow={retailStack.eyebrow} title={retailStack.title} />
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
                {on && <motion.span layoutId="rt-stack-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-accent-2" />}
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

/* ── Retail formats: numbered rows that rise in on scroll; on hover a rose
      wash sweeps across the row and the arrow slides out. ────────────────── */
export function RetailFormats() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="rt-formats" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="rt-formats" eyebrow={retailFormats.eyebrow} title={retailFormats.title} />
        <motion.ol
          className="mt-14 border-t border-border"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.08 } } }}
        >
          {retailFormats.items.map((it, i) => (
            <motion.li
              key={it.title}
              variants={{ hidden: { opacity: 0, y: reduce ? 0 : 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              className="border-b border-border"
            >
              <Link
                href="/#start"
                className="group relative grid items-center gap-3 overflow-hidden px-2 py-7 sm:grid-cols-[4rem_minmax(0,0.9fr)_minmax(0,1.6fr)_3rem] sm:gap-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-0 origin-left scale-x-0 bg-gradient-to-r from-[#ff7aa2]/12 via-[#b9a4ff]/10 to-transparent transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
                <span className="relative font-mono text-sm text-accent-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative font-display text-2xl font-medium text-text">{it.title}</span>
                <span className="relative text-muted">{it.body}</span>
                <span className="relative hidden size-11 items-center justify-center rounded-full border border-border text-text transition-[transform,background-color] duration-300 group-hover:translate-x-1 group-hover:bg-accent-2 group-hover:text-on-accent sm:inline-flex">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ol>
        <Link href="/projects" className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-2 px-6 font-semibold text-on-accent shadow-[var(--shadow-accent)]">
          See our project work <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
