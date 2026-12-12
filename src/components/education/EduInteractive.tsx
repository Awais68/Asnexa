"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BarChart3, Brain, CircleCheck, Cpu, Plus, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { eduChallenges, eduImpact, eduOrgs, eduProducts, eduStack, eduStakeholders, eduTech } from "@/content/pages/education";
import { s } from "./shapes";
import { titleCase } from "@/lib/title-case";

const spring = { type: "spring", stiffness: 320, damping: 30 } as const;
const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/* ── Impact (dark). Technique 4: two polygon floats, left and right, so the
      lead fills the space between them like the pages of an open book.
      GSAP counts each published figure up once it scrolls into view. ───── */
export function EduImpact() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-im='page']", {
          scaleY: 0,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-im='band']", start: "top 80%", once: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-im='num']").forEach((el) => {
          const end = Number(el.dataset.value);
          const decimals = Number(el.dataset.decimals ?? 0);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: end,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = obj.v.toFixed(decimals);
            },
          });
        });
        gsap.from("[data-im='card']", {
          y: 48,
          opacity: 0,
          rotateX: -12,
          transformOrigin: "50% 100%",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-im='cards']", start: "top 85%", once: true },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="ed-impact" className="theme-dark relative isolate overflow-hidden bg-[#070818] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 size-[34rem] rounded-full bg-[#c4a7ff]/10 blur-[120px]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <p className="font-mono text-eyebrow font-medium uppercase text-[#7cf5c8]">{eduImpact.eyebrow}</p>
        <div data-im="band" className="mt-6">
          <span aria-hidden="true" data-im="page" className={s.pageL} />
          <span aria-hidden="true" data-im="page" className={s.pageR} />
          <h2 id="ed-impact" className="pt-6 text-center font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl">
            {eduImpact.title}
          </h2>
          <p className="mt-5 text-center text-lg leading-relaxed text-muted">{eduImpact.lead}</p>
        </div>
        <div className="clear-both" />

        <ul data-im="cards" className="mt-14 grid gap-5 [perspective:900px] md:grid-cols-3">
          {eduImpact.stats.map((st) => (
            <li key={st.label} data-im="card" data-glass className={`lglass glass-distort flex flex-col p-7 ${s.fold}`}>
              <p className="font-display text-5xl font-medium text-[#c4a7ff] sm:text-6xl">
                {st.prefix}
                <span data-im="num" data-value={st.value} data-decimals={st.decimals ?? 0}>
                  {st.value.toFixed(st.decimals ?? 0)}
                </span>
                {st.suffix}
              </p>
              <p className="mt-4 flex-1 leading-relaxed text-text">{st.label}</p>
              <a
                href={st.href}
                target="_blank"
                rel="noopener"
                className="mt-6 border-t border-white/10 pt-4 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint underline-offset-4 hover:text-text hover:underline"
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

/* ── Challenges: a vertical tab list beside a dark panel. A shared-layout bar
      slides between tabs; the panel photo wipes in on a clip-path. ──────── */
export function EduChallenges({ images }: { images: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = eduChallenges.items;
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
    <section aria-labelledby="ed-challenges" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="ed-challenges" eyebrow={eduChallenges.eyebrow} title={eduChallenges.title} />

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)]">
          <LayoutGroup id="ed-challenges">
            <div
              role="tablist"
              aria-label="Education challenges"
              aria-orientation="vertical"
              onKeyDown={onKey}
              className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:border-l lg:border-border"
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
                    className={`relative min-h-12 shrink-0 rounded-full px-5 text-left text-sm font-medium transition-colors lg:rounded-none lg:px-6 ${on ? "text-text" : "text-muted hover:text-text"}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="ed-challenge-bar"
                        transition={reduce ? { duration: 0 } : spring}
                        className="absolute inset-0 rounded-full bg-panel shadow-[var(--shadow-glass)] lg:inset-y-0 lg:left-[-1px] lg:right-0 lg:rounded-none lg:rounded-r-xl lg:border-l-2 lg:border-[#8f6bff]"
                      />
                    )}
                    <span className="relative whitespace-nowrap lg:whitespace-normal">
                      <span className="mr-3 font-mono text-xs text-[#8f6bff]">{pad(i + 1)}</span>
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
                className={`theme-dark relative isolate grid overflow-hidden rounded-[1.75rem] bg-[#0d0f2a] text-text md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] ${s.fold}`}
              >
                <motion.div
                  initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
                  animate={{ clipPath: "inset(0 0 0% 0)" }}
                  transition={{ duration: reduce ? 0 : 0.75, ease }}
                  className="relative min-h-64 md:min-h-[24rem]"
                >
                  {images[active]}
                </motion.div>
                <div className="flex flex-col justify-center p-8 sm:p-10">
                  <p className="font-display text-6xl font-medium text-[#7cf5c8]">{pad(active + 1)}</p>
                  <h3 className="mt-4 font-display text-2xl font-medium sm:text-3xl">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{item.body}</p>
                  <Link href="/contact" className="lglass mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-full px-6 text-sm font-semibold text-text">
                    Solve this with us <ArrowUpRight aria-hidden="true" className="size-4 text-[#7cf5c8]" />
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

/* ── Products (dark): pill tabs with a sliding glass pill; the panel is a
      folder-tab card whose photo crossfades and features stagger in. ───── */
export function EduProducts({ images }: { images: ReactNode[] }) {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const items = eduProducts.items;
  const it = items[tab];

  return (
    <section aria-labelledby="ed-products" className="theme-dark relative isolate overflow-hidden bg-[#0d0f2a] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-50" />
      <div aria-hidden="true" className="absolute -left-40 bottom-0 -z-10 size-[32rem] rounded-full bg-[#7cf5c8]/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="ed-products" eyebrow={eduProducts.eyebrow} title={eduProducts.title} />
        <div role="tablist" aria-label="Education products" className="lglass mt-10 inline-flex max-w-full flex-wrap gap-1 rounded-[1.5rem] p-1.5">
          {items.map((p, i) => {
            const on = tab === i;
            return (
              <button
                key={p.label}
                id={`${uid}-t${i}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`${uid}-p`}
                onClick={() => setTab(i)}
                className={`relative min-h-11 rounded-full px-5 text-sm font-medium transition-colors ${on ? "text-[#160b38]" : "text-muted hover:text-text"}`}
              >
                {on && <motion.span layoutId="ed-product-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-[#c4a7ff]" />}
                <span className="relative">{p.label}</span>
              </button>
            );
          })}
        </div>

        <div id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t${tab}`} className="mt-8">
          <div className={`lglass grid gap-0 overflow-hidden pt-5 lg:grid-cols-2 ${s.tab}`}>
            <div className="relative min-h-64 overflow-hidden lg:min-h-[22rem]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={tab}
                  initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.6, ease }}
                  className="absolute inset-0"
                >
                  {images[tab]}
                </motion.div>
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: reduce ? 0 : 0.07 } } }}
                className="flex flex-col justify-center p-8 sm:p-10"
              >
                <motion.h3 variants={{ hidden: { y: reduce ? 0 : 12, opacity: 0 }, show: { y: 0, opacity: 1 } }} className="font-display text-3xl font-medium">
                  {titleCase(it.label)}
                </motion.h3>
                <motion.p variants={{ hidden: { y: reduce ? 0 : 12, opacity: 0 }, show: { y: 0, opacity: 1 } }} className="mt-4 leading-relaxed text-muted">
                  {it.body}
                </motion.p>
                <ul className="mt-6 space-y-3">
                  {it.features.map((f) => (
                    <motion.li
                      key={f}
                      variants={{ hidden: { x: reduce ? 0 : -14, opacity: 0 }, show: { x: 0, opacity: 1 } }}
                      className="flex items-center gap-3 text-text"
                    >
                      <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-[#7cf5c8]" />
                      {f}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Technologies (dark): four glass cards that tilt toward the pointer
      (Framer motion values + springs) and rise in with a GSAP stagger while
      GSAP scrubs the rule above them. ──────────────────────────────────── */
const techIcons = [Brain, BarChart3, Sparkles, Cpu];

function TiltCard({ children, className }: { children: ReactNode; className: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rx = useSpring(useTransform(y, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  // The <li> is GSAP's (entrance); the inner div is Framer's (tilt), so the
  // two never fight over one transform and the server HTML stays visible.
  return (
    <li data-tc className="flex [perspective:800px]">
      <motion.div
        data-glass
        // Always the same style on server and client; reduced motion just
        // never moves the values off centre.
        style={{ rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - r.left) / r.width);
          y.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          x.set(0.5);
          y.set(0.5);
        }}
        className={`w-full ${className}`}
      >
        {children}
      </motion.div>
    </li>
  );
}

export function EduTech() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-tc]", {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-tc-list]", start: "top 85%", once: true },
        });
        gsap.fromTo("[data-tc-line]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-tc-list]", start: "top 80%", end: "bottom 60%", scrub: 0.5 } });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="ed-tech" className="theme-dark relative isolate overflow-hidden bg-[#070818] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="ed-tech" eyebrow={eduTech.eyebrow} title={eduTech.title} intro={eduTech.lead} />
        <div className="relative mt-14">
          <div aria-hidden="true" data-tc-line className="absolute -top-6 left-0 right-0 hidden h-px origin-left bg-[#c4a7ff]/60 lg:block" />
          <ol data-tc-list className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {eduTech.items.map((t, i) => {
              const Icon = techIcons[i];
              return (
                <TiltCard key={t.title} className={`lglass glass-distort flex flex-col p-7 ${s.fold}`}>
                  <span className="flex items-center justify-between">
                    <span className="font-display text-3xl font-medium text-[#7cf5c8]">{pad(i + 1)}</span>
                    <Icon aria-hidden="true" className="size-6 text-[#c4a7ff]" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-medium">{t.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{t.body}</p>
                </TiltCard>
              );
            })}
          </ol>
        </div>
        <Link href="/services" className="lglass mt-10 inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-text">
          View all services <ArrowUpRight aria-hidden="true" className="size-4 text-[#7cf5c8]" />
        </Link>
      </div>
    </section>
  );
}

/* ── Stakeholders: arched photo windows, revealed by the page's data-stagger.
      On hover the arch lifts and the photo zooms (Framer variants). ─────── */
export function EduStakeholders({ images }: { images: ReactNode[] }) {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="ed-who" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="ed-who" eyebrow={eduStakeholders.eyebrow} title={eduStakeholders.title} />
        <ul data-stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {eduStakeholders.items.map((it, i) => (
            <motion.li
              key={it.title}
              data-stagger-item
              whileHover="hover"
              className="group"
            >
              <motion.div
                variants={{ hover: reduce ? {} : { y: -8 } }}
                transition={spring}
                className={`theme-dark relative isolate aspect-[4/5] overflow-hidden bg-[#0d0f2a] text-text ${s.arch}`}
              >
                <motion.div variants={{ hover: reduce ? {} : { scale: 1.07 } }} transition={{ duration: 0.8, ease }} className="absolute inset-0 -z-10">
                  {images[i]}
                </motion.div>
                <div className="lglass absolute inset-x-3 bottom-3 rounded-[1.1rem] p-5">
                  <p className="font-mono text-xs text-[#7cf5c8]">{pad(i + 1)}</p>
                  <h3 className="mt-1 font-display text-xl font-medium sm:text-2xl">{it.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{it.body}</p>
                </div>
              </motion.div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Organisations: an accordion whose rows expand with a height spring and
      a rotating plus. One open at a time. ─────────────────────────────── */
export function EduOrgs() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const uid = useId();
  return (
    <section aria-labelledby="ed-orgs" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <SectionHeader id="ed-orgs" eyebrow={eduOrgs.eyebrow} title={eduOrgs.title} />
        <ul className="mt-12 border-t border-border">
          {eduOrgs.items.map((it, i) => {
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
                    className="group grid w-full grid-cols-[3rem_minmax(0,1fr)_2.5rem] items-center gap-4 py-6 text-left"
                  >
                    <span className="font-mono text-xs text-faint">{pad(i + 1)}</span>
                    <span className={`font-display text-xl font-medium transition-colors sm:text-2xl ${on ? "text-text" : "text-muted group-hover:text-text"}`}>{it.title}</span>
                    <motion.span
                      animate={{ rotate: on ? 45 : 0 }}
                      transition={reduce ? { duration: 0 } : spring}
                      className={`flex size-10 items-center justify-center rounded-full border ${on ? "border-[#8f6bff] bg-[#8f6bff] text-white" : "border-border text-muted"}`}
                    >
                      <Plus aria-hidden="true" className="size-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      key="body"
                      id={`${uid}-r${i}`}
                      role="region"
                      aria-labelledby={`${uid}-h${i}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.4, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pl-16 leading-relaxed text-muted">{it.body}</p>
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

/* ── Tech stack: tabs with a sliding pill and staggered chips. ─────────── */
export function EduStack() {
  const [tab, setTab] = useState(0);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = eduStack.tabs;
  return (
    <section aria-labelledby="ed-stack" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="ed-stack" eyebrow={eduStack.eyebrow} title={eduStack.title} />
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
                className={`relative min-h-11 rounded-full px-5 text-sm font-medium transition-colors ${on ? "text-white" : "text-muted hover:text-text"}`}
              >
                {on && <motion.span layoutId="ed-stack-pill" transition={reduce ? { duration: 0 } : spring} className="absolute inset-0 rounded-full bg-[#5b3fd6]" />}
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
