"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import {
  marketingChallenges,
  marketingEngagement,
  marketingManifesto,
  marketingRole,
  marketingSectors,
  marketingStack,
} from "@/content/pages/marketing";
import { BLOB_INVERTED, BLOB_PATH, m } from "./shapes";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;
const PINK = "#ff5fa2";

function Highlight({ title, highlight, className }: { title: string; highlight: string; className: string }) {
  const [before, after] = title.split(highlight);
  return (
    <>
      {before}
      <span className={className}>{highlight}</span>
      {after}
    </>
  );
}

/* ── Role of AI: published figures, counted up by GSAP on scroll. The final
      value is in the server HTML, so the numbers read correctly without JS. ── */
export function MarketingRole() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: end,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => (el.textContent = String(Math.round(obj.v))),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        gsap.from("[data-role='card']", {
          y: 50,
          opacity: 0,
          rotateX: -12,
          transformOrigin: "50% 100%",
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-role='grid']", start: "top 85%", once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="mkt-role" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader
          id="mkt-role"
          eyebrow={marketingRole.eyebrow}
          title={<Highlight title={marketingRole.title} highlight={marketingRole.highlight} className="text-accent-2-text" />}
          intro={marketingRole.lead}
        />
        <ul data-role="grid" className="mt-14 grid gap-5 [perspective:1200px] md:grid-cols-3">
          {marketingRole.stats.map((st) => (
            <li
              key={st.source}
              data-role="card"
              data-glass
              className={`lglass glass-distort relative flex flex-col p-8 ${m.notch}`}
            >
              <p className="font-display text-6xl font-medium tracking-tight text-text">
                {"prefix" in st && st.prefix}
                <span data-count={st.value}>{st.value}</span>
                <span className="text-[#ff5fa2]">{st.suffix}</span>
              </p>
              <p className="mt-4 leading-relaxed text-muted">{st.label}</p>
              <div className="mt-auto pt-7">
              <a
                href={st.href}
                target="_blank"
                rel="noopener"
                className={`inline-flex items-center gap-1.5 bg-accent-2/10 px-3 pt-1.5 pb-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent-2-text transition-colors hover:bg-accent-2/20 ${m.tag}`}
              >
                {st.source}
                <ExternalLink aria-hidden="true" className="size-3" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Manifesto band (decorative). Technique 5: the float's shape-outside is
      the external blob.svg; an inline SVG clipPath with the inverted path
      covers everything outside the blob in the band colour, and a matching
      outline is drawn in by GSAP. Plain stacked layout below 900px. ───────── */
export function MarketingManifesto({ image }: { image: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const ring = root.current?.querySelector<SVGPathElement>("[data-mf='ring']");
        if (ring) {
          const len = ring.getTotalLength();
          gsap.fromTo(
            ring,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 75%", end: "center 45%", scrub: 0.8 } },
          );
        }
        gsap.fromTo(
          "[data-mf='photo']",
          { scale: 1.25 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.from("[data-mf='line']", {
          opacity: 0.15,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: "[data-mf='text']", start: "top 80%", end: "bottom 55%", scrub: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  // Split into phrases so the scroll-scrubbed highlight moves through them.
  const phrases = marketingManifesto.statement.split(/(?<=[.,])\s+/);

  return (
    <section
      ref={root}
      aria-label={marketingManifesto.eyebrow}
      className="theme-dark relative isolate overflow-hidden bg-[#160d33] py-24 text-text [--mkt-band:#160d33] sm:py-28"
    >
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="mkt-blob-clip" clipPathUnits="objectBoundingBox">
            <path transform="scale(0.01)" d={BLOB_PATH} />
          </clipPath>
          <clipPath id="mkt-blob-inverted" clipPathUnits="objectBoundingBox">
            <path transform="scale(0.01)" clipRule="evenodd" fillRule="evenodd" d={BLOB_INVERTED} />
          </clipPath>
        </defs>
      </svg>
      <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-[28rem] rounded-full bg-[#ff5fa2]/20 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className={m.blob} aria-hidden="true">
          <div className="absolute inset-0 overflow-hidden">
            <div data-mf="photo" className="absolute inset-0">
              {image}
            </div>
          </div>
          <div className="mkt-blob-cover" />
          <svg className="mkt-blob-ring" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path data-mf="ring" d={BLOB_PATH} fill="none" stroke={PINK} strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <p className="relative z-[1] font-mono text-eyebrow uppercase text-[#ff9cc6]">{marketingManifesto.eyebrow}</p>
        <p data-mf="text" className="relative z-[1] mt-5 font-display text-3xl font-medium leading-[1.2] tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem]">
          {phrases.map((p, i) => (
            <span key={i} data-mf="line">
              {p}{" "}
            </span>
          ))}
        </p>
        <div className="clear-both" />
      </div>
    </section>
  );
}

/* ── Challenges: vertical tabs, a shared-layout indicator and an
      AnimatePresence panel swap. Arrow keys move between tabs. ─────────── */
export function MarketingChallenges({ images }: { images: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = marketingChallenges.items;
  const item = items[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (active + dir + items.length) % items.length;
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <section aria-labelledby="mkt-challenges" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="mkt-challenges" eyebrow={marketingChallenges.eyebrow} title={marketingChallenges.title} />
        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <LayoutGroup id="mkt-challenges">
            <div role="tablist" aria-orientation="vertical" aria-label="Marketing challenges" onKeyDown={onKey} className="flex flex-col border-l border-border">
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
                        layoutId="mkt-challenge-bg"
                        transition={reduce ? { duration: 0 } : spring}
                        className="absolute inset-0 -z-0 rounded-r-2xl border-l-[3px] border-[#ff5fa2] bg-[#ff5fa2]/[0.07]"
                      />
                    )}
                    <span className="relative font-mono text-xs text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
                    <span className="relative font-medium">{it.title}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="relative min-h-[22rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, clipPath: "circle(8% at 92% 8%)" }}
                animate={{ opacity: 1, clipPath: "circle(150% at 92% 8%)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`theme-dark relative isolate overflow-hidden bg-[#1a1038] p-8 text-text sm:p-10 ${m.notch}`}
              >
                <div aria-hidden="true" className="absolute inset-0 -z-10">
                  <div className="absolute inset-[-6%] scale-105 opacity-45 blur-[5px]">{images[active]}</div>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1a1038]/95 via-[#1a1038]/80 to-[#1a1038]/40" />
                </div>
                <p className="font-display text-6xl font-medium text-[#ff5fa2]">{String(active + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-display text-2xl font-medium sm:text-3xl">{item.title}</h3>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{item.body}</p>
                <Link href="/contact" className="lglass mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-text">
                  Solve this with us <ArrowUpRight aria-hidden="true" className="size-4 text-[#ff5fa2]" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Engagement: on lg screens the section pins and each step's photo wipes
      in with a GSAP-scrubbed clip-path as its copy scrolls past. Below lg
      (or with reduced motion) it is a plain stacked list. ───────────────── */
export function MarketingEngagement({ images }: { images: ReactNode[] }) {
  const root = useRef<HTMLElement>(null);
  const steps = marketingEngagement.steps;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const panes = gsap.utils.toArray<HTMLElement>("[data-eng='pane']");
        const copies = gsap.utils.toArray<HTMLElement>("[data-eng='copy']");
        gsap.set(panes.slice(1), { clipPath: "inset(100% 0% 0% 0% round 1.5rem)" });
        copies.forEach((c, i) => {
          ScrollTrigger.create({
            trigger: c,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: (self) => c.classList.toggle("is-active", self.isActive),
          });
          if (i === 0) return;
          gsap.to(panes[i], {
            clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
            ease: "none",
            scrollTrigger: { trigger: c, start: "top 85%", end: "top 45%", scrub: 0.6 },
          });
        });
        gsap.fromTo(
          "[data-eng='bar']",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-eng='list']", start: "top 60%", end: "bottom 60%", scrub: true } },
        );
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="mkt-engagement" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="mkt-engagement" eyebrow={marketingEngagement.eyebrow} title={marketingEngagement.title} intro={marketingEngagement.lead} />
        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <ol data-eng="list" className="relative space-y-6 lg:space-y-[32vh] lg:py-[12vh]">
            <span aria-hidden="true" className="absolute left-0 top-0 hidden h-full w-px bg-border lg:block" />
            <span aria-hidden="true" data-eng="bar" className="absolute left-0 top-0 hidden h-full w-px origin-top bg-[#ff5fa2] lg:block" />
            {steps.map((st, i) => (
              <li key={st.title} data-eng="copy" className="group lg:pl-10 [&.is-active_h3]:text-text [&.is-active_span]:bg-[#ff5fa2] [&.is-active_span]:text-[#2a0716]">
                <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-3xl lg:hidden">{images[i]}</div>
                <span className="inline-flex size-10 items-center justify-center rounded-full border border-border font-mono text-xs text-muted transition-colors duration-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-3xl font-medium text-text transition-colors duration-500 lg:text-muted">{st.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted">{st.body}</p>
              </li>
            ))}
          </ol>
          <div className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-h)+3rem)] aspect-[4/5] max-h-[72vh] w-full">
              {steps.map((st, i) => (
                <div key={st.title} data-eng="pane" className="absolute inset-0 overflow-hidden rounded-3xl" style={{ zIndex: i }}>
                  {images[i]}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent" />
                  <span className="absolute bottom-5 left-6 font-mono text-xs uppercase tracking-[0.2em] text-white/85">
                    {String(i + 1).padStart(2, "0")} · {st.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Disciplines: flex panels that widen on hover/focus (Framer layout). ── */
export function MarketingSectors({ images }: { images: ReactNode[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="mkt-sectors" className="theme-dark relative isolate overflow-hidden bg-[#0b0820] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute -left-32 bottom-0 -z-10 size-[30rem] rounded-full bg-[#ff5fa2]/15 blur-[120px]" />
      <div aria-hidden="true" className="absolute -right-32 top-0 -z-10 size-[26rem] rounded-full bg-[#3fe0ff]/10 blur-[120px]" />
      <div className="mx-auto max-w-[96rem] px-5 sm:px-10">
        <SectionHeader id="mkt-sectors" eyebrow={marketingSectors.eyebrow} title={marketingSectors.title} intro={marketingSectors.lead} />
        <ul className="mt-14 flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
          {marketingSectors.items.map((it, i) => {
            const on = open === i;
            return (
              <motion.li
                key={it.title}
                layout={!reduce}
                transition={spring}
                onMouseEnter={() => setOpen(i)}
                className={`group relative isolate flex min-h-64 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b0820] lg:min-h-0 ${on ? "lg:flex-[3]" : "lg:flex-1"}`}
              >
                <div aria-hidden="true" className={`absolute inset-0 -z-10 transition-[opacity,filter] duration-500 ${on ? "opacity-100" : "opacity-55 grayscale-[40%]"}`}>
                  {images[i]}
                </div>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b0820] via-[#0b0820]/65 to-[#0b0820]/5" />
                <button
                  type="button"
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                  aria-expanded={on}
                  className="flex w-full flex-col justify-end p-6 text-left"
                >
                  <span className="font-mono text-xs text-[#ff9cc6]">{String(i + 1).padStart(2, "0")}</span>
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
                        className="lglass mt-3 max-w-md rounded-2xl p-4 text-sm leading-relaxed text-muted"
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
export function MarketingStack() {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = marketingStack.tabs;

  return (
    <section aria-labelledby="mkt-stack" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="mkt-stack" eyebrow={marketingStack.eyebrow} title={marketingStack.title} />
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
                  <motion.span layoutId="mkt-stack-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-accent-2" />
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
