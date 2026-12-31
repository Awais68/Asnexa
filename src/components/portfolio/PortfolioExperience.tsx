"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Lock } from "lucide-react";
import { Github } from "@/pf/lib/brand-icons";
import type { ProjectCard } from "@/pf/lib/projects-server";
import { isOptimizableImage } from "@/pf/lib/image-hosts";
import { projectImageSrc } from "@/pf/lib/utils";
import { usePrefs } from "@/lib/prefs";
import { CtaButton } from "@/components/ui/CtaButton";
import { SceneGate } from "@/components/three/SceneGate";
import type { AfterHoursMode } from "./AfterHoursScene";

const AfterHoursScene = dynamic(() => import("./AfterHoursScene"), { ssr: false });
const PlateFieldScene = dynamic(() => import("./PlateFieldScene"), { ssr: false });

/** What the case-study list needs, serialised from the server. */
export type CaseItem = {
  slug: string;
  title: string;
  category: string;
  year?: string;
  image: string;
  stack?: string[];
  description: string;
  problem?: string;
  solution?: string;
  results: string;
  conclusion?: string;
  highlights: string[];
  metrics?: { value: string; label: string }[];
  href?: string;
};

const CASES = "Case studies";
const PARAM = "case-studies";
const PAGE = 12;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * /projects and /projects?filter=case-studies. One route, two modes. The
 * server renders the right mode for the URL; switching modes here swaps the
 * hero copy and its clip technique, re-lights the 3D facade, and keeps the URL
 * shareable with history.replaceState.
 */
export function PortfolioExperience({
  cards,
  cases,
  initialMode,
  stats,
}: {
  cards: ProjectCard[];
  cases: CaseItem[];
  initialMode: AfterHoursMode;
  stats: { value: string; label: string }[];
}) {
  const [mode, setMode] = useState<AfterHoursMode>(initialMode);
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(PAGE);
  const reduce = useReducedMotion();

  const categories = useMemo(() => {
    const seen: string[] = [];
    for (const p of cards) if (!seen.includes(p.category)) seen.push(p.category);
    return ["All", CASES, ...seen];
  }, [cards]);
  const active = mode === "cases" ? CASES : category;
  const filtered = useMemo(() => (category === "All" ? cards : cards.filter((p) => p.category === category)), [cards, category]);
  const countFor = (c: string) => (c === "All" ? cards.length : c === CASES ? cases.length : cards.filter((p) => p.category === c).length);

  function choose(c: string) {
    const nextMode: AfterHoursMode = c === CASES ? "cases" : "all";
    setMode(nextMode);
    if (c !== CASES) setCategory(c);
    setVisible(PAGE);
    const url = new URL(window.location.href);
    if (nextMode === "cases") url.searchParams.set("filter", PARAM);
    else url.searchParams.delete("filter");
    window.history.replaceState(window.history.state, "", url);
  }

  return (
    <>
      <Hero mode={mode} stats={stats} caseCount={cases.length} />

      <div id="work" className="sticky top-[calc(var(--header-h)+0.5rem)] z-30 px-5 pt-6 sm:px-8 lg:px-12 2xl:px-16">
        <LayoutGroup id="pf2-filter">
          <div role="toolbar" aria-label="Filter the work" className="lglass no-scrollbar flex gap-1.5 overflow-x-auto rounded-full p-1.5 shadow-[var(--shadow-nav)]">
            {categories.map((c) => {
              const on = active === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(c)}
                  className={`relative isolate flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
                    on ? "text-on-accent" : "text-muted hover:text-text"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="pf2-filter-pill"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-accent-2"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  {c}
                  <span className={`tabular-nums ${on ? "text-on-accent/75" : "text-faint"}`}>{countFor(c)}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {mode === "all" ? (
          <AllWork
            key="all"
            cards={filtered}
            category={category}
            visible={visible}
            onMore={() => setVisible((v) => v + PAGE)}
          />
        ) : (
          <CaseStudies key="cases" cases={cases} />
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen"];
/** The case count as a word for the headline, so it never drifts from the list. */
const countWord = (n: number) => WORDS[n] ?? String(n);

function Hero({ mode, stats, caseCount }: { mode: AfterHoursMode; stats: { value: string; label: string }[]; caseCount: number }) {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // One entrance on first load; later mode switches are handled by AnimatePresence.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-ph='eyebrow']", { y: 12, opacity: 0, duration: 0.5 })
          .from("[data-ph='word']", { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.045 }, "-=0.2")
          .from("[data-ph='shape']", { clipPath: "inset(0 0 0 100%)", duration: 1.1, ease: "expo.out" }, "-=0.6")
          .from("[data-ph='lead']", { y: 16, opacity: 0, duration: 0.6 }, "-=0.8")
          .from("[data-ph='stat']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.07 }, "-=0.3");
        gsap.to("[data-ph='bg']", { scale: 1.06, duration: 20, ease: "none", yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const copy =
    mode === "all"
      ? {
          eyebrow: "Portfolio",
          title: ["Systems", "That", "Keep", "Running", "After", "Everyone", "Logs", "Off."],
          accentFrom: 3,
          lead: "Production SaaS platforms, autonomous agents, internal dashboards and client websites. Every entry is a real project. Filter by category, or open the case studies for the problem, the build and what changed.",
          bg: "/images/redesign/projects/night-city.webp",
        }
      : {
          eyebrow: "Case studies",
          title: [countWord(caseCount), "Builds,", "Written", "Up", "in", "Full."],
          accentFrom: 2,
          lead: "Problem, build and outcome for each, ordered by how much of the work we can show you: real screens and integrations first. Every figure is a count of what was built, not a projected saving.",
          bg: "/images/redesign/projects/team-build.webp",
        };

  return (
    <section
      ref={root}
      aria-labelledby="pf2-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#070b1a] pb-14 pt-[calc(var(--header-h)+3.5rem)] text-text"
    >
      {/* The clipPath the stepped float uses: same path as stepped-shape.svg. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="pf2-stepped-clip" clipPathUnits="objectBoundingBox">
            <path d="M1 0H0.42V0.16H0.22V0.38H0.06V0.62H0.18V0.8H0.36V1H1Z" />
          </clipPath>
        </defs>
      </svg>

      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div
            key={copy.bg}
            data-ph="bg"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.6 }}
          >
            <Image src={copy.bg} alt="" fill preload sizes="100vw" className="object-cover opacity-45" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-[#070b1a]/72" />
      </div>
      <SceneGate
        className="pointer-events-none absolute inset-0 -z-10 opacity-35 lg:opacity-70"
        render={(running, onReady) => <AfterHoursScene running={running} onReady={onReady} mode={mode} caseCount={caseCount} />}
      />

      <div className="px-5 sm:px-8 lg:px-12 2xl:px-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={reduce ? { duration: 0 } : { duration: 0.4, ease: EASE }}
            className="flow-root"
          >
            {mode === "all" ? (
              <div data-ph="shape" className="pf2-stepped">
                <Image
                  src="/images/redesign/projects/monitors.webp"
                  alt="A developer at a desk with several monitors showing live dashboards late at night"
                  fill
                  sizes="(min-width:1024px) 52vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div data-ph="shape" aria-hidden="true" className="pf2-slant flex-col items-end justify-end p-6 text-right text-white">
                <span className="font-display text-7xl font-semibold leading-none xl:text-8xl">{caseCount}</span>
                <span className="mt-2 text-sm font-semibold">case studies, strongest evidence first</span>
              </div>
            )}

            <p
              data-ph="eyebrow"
              className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent"
            >
              <span className="size-1.5 rounded-full bg-accent" />
              {copy.eyebrow}
            </p>
            <h1
              id="pf2-hero-title"
              className="mt-6 font-display text-[2.6rem] font-medium leading-[1.03] tracking-[-0.03em] sm:text-6xl xl:text-[5rem]"
            >
              {copy.title.map((w, i) => (
                <Fragment key={`${mode}-${i}`}>
                  <span className="inline-block overflow-hidden pb-1 align-bottom">
                    <span data-ph="word" className={`inline-block ${i >= copy.accentFrom && i < copy.accentFrom + 2 ? "italic text-accent" : ""}`}>
                      {w}
                    </span>
                  </span>
                  {i < copy.title.length - 1 && " "}
                </Fragment>
              ))}
            </h1>
            <p data-ph="lead" className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl lg:max-w-none">
              {copy.lead}
            </p>
            <div data-ph="lead" className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaButton href="/contact" tone="light">
                Get your project done
              </CtaButton>
              <a href="#work" className="lglass inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 font-semibold text-text">
                {mode === "all" ? "Browse the work" : "Read the case studies"} <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </div>
            {/* Asnexa logo top-right */}
            <div className="absolute top-6 right-6 md:top-8 md:right-8 flex items-center gap-2">
              <Image
                src="/brand/asnexa-logo-full-white.png"
                alt="Asnexa logo"
                width={40}
                height={40}
                className="rounded-md"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        <dl className="clear-both mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-ph="stat" className="lglass flex flex-col rounded-2xl p-5">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="order-first font-display text-4xl font-semibold tabular-nums text-text">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Cover({ src, alt, sizes, className = "" }: { src?: string; alt: string; sizes: string; className?: string }) {
  if (!src) return <div className="absolute inset-0 bg-surface" />;
  const url = projectImageSrc(src);
  return (
    <Image
      src={url}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={!isOptimizableImage(url)}
      className={`object-cover object-top ${className}`}
    />
  );
}

/** Scope figures mix counts with words ("Scoped", "RAG"), so the value size
    adapts instead of letting a long word break the row. */
function Metrics({ metrics, dense = false }: { metrics: { value: string; label: string }[]; dense?: boolean }) {
  return (
    <dl className={`grid gap-px overflow-hidden rounded-2xl bg-line ${dense ? "sm:grid-cols-3" : "sm:grid-cols-3"}`}>
      {metrics.map((m) => (
        <div key={m.label} className="flex h-full flex-col bg-raise px-4 py-4">
          <dd
            className={`order-first font-display font-semibold text-balance text-accent-2-text ${
              m.value.length > 3 ? "text-xl leading-snug" : "text-[2rem] leading-none"
            }`}
          >
            {m.value}
          </dd>
          <dt className="mt-auto pt-2 text-[0.8125rem] leading-snug text-muted">{m.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Built with">
      {items.slice(0, 5).map((t) => (
        <li key={t} className="inline-flex items-center rounded-full border border-line bg-raise px-3 py-1 text-[0.8125rem] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Actions({ c }: { c: CaseItem }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link
        href={`/projects/${c.slug}`}
        className="border-run inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-2 px-6 font-semibold text-on-accent shadow-[var(--shadow-accent)] transition-transform duration-300 hover:-translate-y-0.5"
      >
        Read the case study <ArrowUpRight aria-hidden="true" className="size-4" />
      </Link>
      {c.href ? (
        <a
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-text underline-offset-4 hover:text-accent-2-text hover:underline"
        >
          Visit the live site <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      ) : null}
    </div>
  );
}


/* ══════════════════════════════════════════════════════════════════════════
   THE INDEX

   The middle of the page. Every build is a glass PLATE with a step struck out
   of one corner, and the category label is seated in that step — the cut
   exists because the label lives in it. Plates alternate which corner is cut,
   so the grid reads as a woven sheet rather than one unit repeated. Behind
   them, a three.js lattice of the same plates carries on past the edge of the
   page. Content and data are unchanged; this is the surface they sit on.
   ══════════════════════════════════════════════════════════════════════════ */

/**
 * The section's one orchestrated moment: plates are dealt onto the sheet.
 * GSAP owns the whole start state, so the server HTML is fully visible and
 * nothing is hidden when the script never runs or motion is off. Each plate
 * is dealt once; re-running after "show more" or a filter change picks up
 * only the plates that have not been dealt yet.
 */
function useDealt(scope: React.RefObject<HTMLElement | null>, deps: unknown[]) {
  const { ready, motion: motionOn } = usePrefs();
  useEffect(() => {
    if (!ready || !motionOn || !scope.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const items = gsap.utils
          .toArray<HTMLElement>("[data-dealt]")
          .filter((n) => !n.hidden && !n.dataset.dealt);
        if (!items.length) return;
        items.forEach((n) => (n.dataset.dealt = "yes"));
        ScrollTrigger.batch(items, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              y: 34,
              opacity: 0,
              scale: 0.97,
              // Dealt from the cut corner, so the turn matches the shape.
              rotate: (_i, t) => ((t as HTMLElement).dataset.flip ? 1.4 : -1.4),
              transformOrigin: (_i, t) => ((t as HTMLElement).dataset.flip ? "0% 0%" : "100% 0%"),
              duration: 0.85,
              ease: "power3.out",
              stagger: 0.07,
              clearProps: "transform,opacity",
            }),
        });
      }, scope);
      return () => ctx.revert();
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, motionOn, scope, ...deps]);
}

/**
 * Pointer tilt, delegated from the grid so one listener serves every plate
 * instead of one per card. Fine pointers only: on a touch screen there is no
 * hover to answer, and the tilt would stick after a tap.
 */
function useTilt(scope: React.RefObject<HTMLElement | null>) {
  const { ready, motion: motionOn } = usePrefs();
  useEffect(() => {
    const root = scope.current;
    if (!root || !ready || !motionOn) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const setters = new WeakMap<HTMLElement, { rx: (v: number) => void; ry: (v: number) => void }>();
    const tilt = (el: HTMLElement) => {
      let s = setters.get(el);
      if (!s) {
        s = {
          rx: gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" }),
          ry: gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" }),
        };
        setters.set(el, s);
      }
      return s;
    };
    const find = (e: PointerEvent) =>
      (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-tilt]") ?? null;

    const move = (e: PointerEvent) => {
      const el = find(e);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = tilt(el);
      s.ry(((e.clientX - r.left) / r.width - 0.5) * 6.5);
      s.rx(((e.clientY - r.top) / r.height - 0.5) * -4.5);
    };
    const out = (e: PointerEvent) => {
      const el = find(e);
      if (!el || el.contains(e.relatedTarget as Node | null)) return;
      const s = tilt(el);
      s.rx(0);
      s.ry(0);
    };

    root.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerout", out);
    return () => {
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerout", out);
    };
  }, [scope, ready, motionOn]);
}

/**
 * One plate: the photograph clipped to a stepped polygon, a 2px accent shelf
 * carrying the same polygon behind it, and the label seated in the step.
 */
function Plate({
  src,
  alt,
  sizes,
  label,
  flip,
  lead,
  className = "",
  frameClassName = "",
}: {
  src?: string;
  alt: string;
  sizes: string;
  label: string;
  flip?: boolean;
  lead?: boolean;
  className?: string;
  frameClassName?: string;
}) {
  const cut = flip ? "pf2-cut-flip" : "pf2-cut";
  return (
    <div className={`pf2-plate ${lead ? "pf2-plate-lead " : ""}${flip ? "pf2-plate-flip " : ""}${className}`}>
      <span aria-hidden="true" className={`pf2-shelf ${cut}`} />
      <div className={`pf2-frame ${cut} ${frameClassName}`}>
        <Cover
          src={src}
          alt={alt}
          sizes={sizes}
          className="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
        />
        {/* Skeleton while loading for local images */}
        {src && !/^https?:\/\//i.test(src) && (
          <div className="absolute inset-0 bg-line/30 rounded-glass-lg animate-pulse" />
        )}
      </div>
      <p className="pf2-seat text-[0.78rem] font-semibold text-text">{label}</p>
    </div>
  );
}

/** The lattice behind the list: the same plates, carrying on past the page. */
function PlateField() {
  return (
    <SceneGate
      className="pf2-field pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem]"
      render={(running, onReady) => <PlateFieldScene running={running} onReady={onReady} />}
    />
  );
}

function AllWork({
  cards,
  category,
  visible,
  onMore,
}: {
  cards: ProjectCard[];
  category: string;
  visible: number;
  onMore: () => void;
}) {
  const reduce = useReducedMotion();
  const grid = useRef<HTMLUListElement>(null);
  useDealt(grid, [cards.length, visible, category]);
  useTilt(grid);
  const shown = Math.min(visible, cards.length);

  return (
    <motion.section
      aria-label="All projects"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.3 }}
      className="relative isolate overflow-hidden bg-surface px-5 pb-28 pt-14 sm:px-8 lg:px-12 2xl:px-16"
    >
      <PlateField />

      <div className="flow-root">
        <div aria-hidden="true" className="pf2-header-plate">
          <span className="pf2-shelf pf2-cut" />
          <div className="pf2-frame pf2-cut">
            <Image
              src="/images/redesign/projects/plate-lattice.webp"
              alt=""
              fill
              sizes="(min-width:1280px) 23rem, (min-width:1024px) 19rem, 100vw"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-scrim" />
          </div>
          <p className="pf2-seat font-mono text-[0.68rem] uppercase tracking-[0.2em] text-text">Index</p>
        </div>

        <h2 className="font-display text-d2 font-medium text-balance text-text">
          {category === "All" ? "Every build, in one sheet" : category}
        </h2>
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-pretty text-muted">
          Each plate is a project that shipped. The label sits in the corner cut out of it; open one for the
          problem it solved, what was built, and what changed afterwards.
        </p>
        <p className="mt-6 flex items-center gap-3 text-sm text-muted">
          <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
          <span>
            Showing <span className="font-semibold tabular-nums text-text">{shown}</span> of{" "}
            <span className="tabular-nums">{cards.length}</span>
          </span>
        </p>
      </div>

      <ul ref={grid} className="mt-10 grid gap-5 grid-cols-1 lg:mt-14">
        {cards.map((p, i) => (
          <ProjectTile key={p.slug} project={p} hidden={i >= visible} flip={i % 2 === 1} />
        ))}
      </ul>

      {cards.length > visible && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onMore}
            className="lglass inline-flex min-h-12 items-center gap-2 rounded-full px-7 font-semibold text-text"
          >
            Show {Math.min(PAGE, cards.length - visible)} more
            <ArrowDown aria-hidden="true" className="size-4" />
          </button>
        </div>
      )}
    </motion.section>
  );
}

/** One project: a plate, the label in its cut corner, and the read beneath. */
function ProjectTile({
  project: p,
  hidden,
  flip,
}: {
  project: ProjectCard;
  hidden: boolean;
  flip: boolean;
}) {
  const live = p.href && p.href !== "#" && !p.isPrivate;
  return (
    <li
      hidden={hidden}
      data-dealt
      data-flip={flip ? "yes" : undefined}
      className="pf2-stage group"
    >
      <article
        data-tilt
        className="pf2-card lglass-panel relative grid overflow-hidden rounded-glass-lg lg:grid-cols-[1.1fr_1fr]"
      >
        <div className={`p-3 sm:p-4 lg:flex lg:items-center ${flip ? "lg:order-last" : ""}`}>
          <Plate
            src={p.images?.[0]}
            alt={`${p.title} screenshot`}
            sizes="(min-width:1024px) 50vw, 100vw"
            label={p.category}
            flip={flip}
            className="w-full"
            frameClassName="aspect-[16/10]"
          />
        </div>
        <div className="flex flex-col p-7 sm:p-9 lg:py-10 lg:pr-10 lg:pl-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs font-semibold text-accent">{String(p.index || 1).padStart(2, '0')}</span>
            <span className="text-faint">/</span>
            <span className="font-mono text-xs text-muted">{p.category}</span>
          </div>
          <h3 className="font-display text-[1.9rem] font-medium leading-[1.1] text-balance text-text sm:text-[2.25rem]">
            {p.hasCaseStudy ? (
              <Link
                href={`/projects/${p.slug}`}
                className="transition-colors duration-300 after:absolute after:inset-0 hover:text-accent-2-text"
              >
                {p.title}
              </Link>
            ) : live ? (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300 after:absolute after:inset-0 hover:text-accent-2-text"
              >
                {p.title}
              </a>
            ) : (
              p.title
            )}
          </h3>
          {p.subtitle && <p className="mt-2 text-base text-accent">{p.subtitle}</p>}
          <div className="mt-4">
            <p className="leading-relaxed text-pretty text-muted text-base">{p.description}</p>
          </div>
          {p.problem && (
            <p className="mt-4 text-sm text-[var(--color-text-muted)] line-clamp-2">
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--color-accent)]">
                Problem
              </span>
              <span className="ml-2 break-words">{p.problem}</span>
            </p>
          )}
          {p.solution && (
            <p className="mt-2 text-sm text-[var(--color-text-muted)] line-clamp-2">
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--color-accent)]">
                Solution
              </span>
              <span className="ml-2 break-words">{p.solution}</span>
            </p>
          )}

          {p.highlights && (
            <div className="mt-7">
              <Metrics metrics={p.highlights.map(h => ({ value: h.value, label: h.label }))} />
            </div>
          )}

          <div className="mt-6 border-t border-line pt-5">
            <p className="text-[0.8125rem] font-semibold text-accent">What changed</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-pretty text-text">
              {p.results || `Production deployment of ${p.title} with full integration and zero downtime.`}
            </p>
          </div>

          {p.stack && (
            <div className="mt-6">
              <Stack items={p.stack} />
            </div>
          )}

          <div className="relative z-10 mt-auto pt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {p.hasCaseStudy && (
              <Link
                href={`/projects/${p.slug}`}
                className="border-run inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-2 px-6 font-semibold text-on-accent shadow-[var(--shadow-accent)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Read case study <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            )}
            {live ? (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-text underline-offset-4 hover:text-accent-2-text hover:underline"
              >
                Visit live site <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            ) : p.isPrivate ? (
              <span className="inline-flex items-center gap-1 text-faint text-sm">
                <Lock aria-hidden="true" className="size-3.5" /> Private client work
              </span>
            ) : null}
            {p.github && p.github !== "#" && !p.isPrivate && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} on GitHub`}
                className="text-muted hover:text-text ml-auto"
              >
                <Github className="size-5" />
              </a>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}

function CaseStudies({ cases }: { cases: CaseItem[] }) {
  const reduce = useReducedMotion();
  const list = useRef<HTMLOListElement>(null);
  useDealt(list, [cases.length]);
  useTilt(list);

  return (
    <motion.section
      aria-label="Case studies"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.3 }}
      className="relative isolate overflow-hidden bg-surface px-5 pb-28 pt-14 sm:px-8 lg:px-12 2xl:px-16"
    >
      <PlateField />

      <div className="flow-root">
        <div aria-hidden="true" className="pf2-header-plate">
          <span className="pf2-shelf pf2-cut" />
          <div className="pf2-frame pf2-cut">
            <Image
              src="/images/redesign/projects/data-wall.webp"
              alt=""
              fill
              sizes="(min-width:1280px) 23rem, (min-width:1024px) 19rem, 100vw"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-scrim" />
          </div>
          <p className="pf2-seat font-mono text-[0.68rem] uppercase tracking-[0.2em] text-text">In full</p>
        </div>

        <h2 className="font-display text-d2 font-medium text-balance text-text">The Work, Written Up in Full</h2>
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-pretty text-muted">
          Each study opens with what was broken, what we built, and what changed once it shipped. The figures
          count what exists in the build, not what it might save you.
        </p>
      </div>

      <ol ref={list} className="mt-12 space-y-8 lg:mt-16 lg:space-y-10">
        {cases.map((c, i) => (
          <CaseRow key={c.slug} item={c} index={i} featured={i === 0} />
        ))}
      </ol>

      {/* "More Case Studies" section */}
      <div className="mt-16 pt-8 border-t border-line">
        <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12 text-center">
          <h3 className="font-display text-xl font-semibold text-text mb-4">
            More Case Studies
          </h3>
          <p className="text-muted text-lg leading-relaxed mb-6">
            Explore our complete portfolio of shipped projects, filter by category, or
            contact us to discuss building custom AI agents, SaaS platforms, or automation
            workflows tailored to your business needs.
          </p>
          <CtaButton href="/contact" tone="light">
            Start a project discussion
          </CtaButton>
        </div>
      </div>
    </motion.section>
  );
}

/**
 * One case study. The first runs wide — a full-width plate above a two-column
 * read — and the rest alternate which side the plate sits on, so the cut
 * corner changes hands down the list instead of stamping the same tile.
 */
function CaseRow({ item: c, index, featured }: { item: CaseItem; index: number; featured?: boolean }) {
  const flip = index % 2 === 1;

  if (featured) {
    return (
      <li data-dealt className="pf2-stage group">
        <article data-tilt className="pf2-card lglass-panel relative overflow-hidden rounded-glass-lg">
          <Plate
            src={c.image}
            alt={`${c.title} screenshot`}
            sizes="100vw"
            label={c.category}
            lead
            frameClassName="aspect-[16/9] lg:aspect-[21/8]"
          />
          <div className="grid gap-x-12 gap-y-8 p-7 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:p-12">
            <div className="flex flex-col">
              <h3 className="font-display text-d3 font-medium leading-[1.08] text-balance text-text">{c.title}</h3>
              <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-pretty text-muted">{c.description}</p>
              {c.stack && (
                <div className="mt-7 lg:mt-auto lg:pt-10">
                  <Stack items={c.stack} />
                </div>
              )}
            </div>
            <div className="flex flex-col gap-7">
              {c.metrics && <Metrics metrics={c.metrics} />}
              <div className="border-t border-line pt-5">
                <p className="text-[0.8125rem] font-semibold text-accent">What changed</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-pretty text-text">{c.results}</p>
              </div>
              <div className="relative z-10 mt-auto">
                <Actions c={c} />
              </div>
            </div>
          </div>
        </article>
      </li>
    );
  }

  return (
    <li data-dealt data-flip={flip ? "yes" : undefined} className="pf2-stage group">
      <article
        data-tilt
        className="pf2-card lglass-panel relative grid overflow-hidden rounded-glass-lg lg:grid-cols-[1.02fr_1fr] xl:grid-cols-[1.1fr_1fr]"
      >
        {/* A fixed shape, centred in a taller row: letting the plate stretch
            to the text column turned a landscape screenshot into a portrait
            crop of one corner of it. */}
        <div className={`p-3 sm:p-4 lg:flex lg:items-center ${flip ? "lg:order-last" : ""}`}>
          <Plate
            src={c.image}
            alt={`${c.title} screenshot`}
            sizes="(min-width:1024px) 50vw, 100vw"
            label={c.category}
            flip={flip}
            className="w-full"
            frameClassName="aspect-[16/10]"
          />
        </div>
        <div className="flex flex-col p-7 sm:p-9 lg:py-10 lg:pr-10 lg:pl-8">
          <h3 className="font-display text-[1.9rem] font-medium leading-[1.1] text-balance text-text sm:text-[2.25rem]">
            {c.title}
          </h3>
          <p className="mt-4 max-w-[58ch] leading-relaxed text-pretty text-muted">{c.description}</p>
          {c.metrics && (
            <div className="mt-7">
              <Metrics metrics={c.metrics} />
            </div>
          )}
          <div className="mt-6 border-t border-line pt-5">
            <p className="text-[0.8125rem] font-semibold text-accent">What changed</p>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-pretty text-text">{c.results}</p>
          </div>
          {c.stack && (
            <div className="mt-6">
              <Stack items={c.stack} />
            </div>
          )}
          <div className="relative z-10 mt-auto pt-8">
            <Actions c={c} />
          </div>
        </div>
      </article>
    </li>
  );
}
