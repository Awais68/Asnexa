"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Lightbulb,
  Maximize2,
  Target,
  TrendingUp,
  UserRound,
  Wrench,
} from "lucide-react";
import { caseStudies } from "@/pf/data/site";
import type { CaseStudy } from "@/pf/data/site";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/pf/components/ui/dialog";
import { cn, projectImageSrc } from "@/pf/lib/utils";

/**
 * Alternating case-study timeline for /case-studies.
 * Each row takes its title color + spine dot color from a rotating palette so
 * the studies read as colorful, distinct chapters instead of one blue list.
 *
 * Desktop: a rainbow spine runs down the center with a big dot at the start and
 * end of the project. Each entry alternates, image on one side, title +
 * description + a spec strip on the other. Clicking the image opens the full
 * detail in a modal (image on top, centered title, full description, highlight
 * bullets, conclusion). Clicking the title expands the same detail inline.
 *
 * Mobile: the spine moves to the left edge and every entry stacks image-first.
 */
/** Rotating palette so every case-study row gets a distinct decent color. */
const ROW_COLORS = [
  "#7c6cff",
  "#38bdf8",
  "#f472b6",
  "#fb923c",
  "#34d399",
  "#facc15",
] as const;

function DetailSection({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--color-accent)]">
        {icon}
        {label}
      </h4>
      <p className="leading-relaxed text-[var(--color-text-muted)]">
        {children}
      </p>
    </div>
  );
}

/** Full detail body shared by the inline accordion and the modal. */
function DetailBody({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <div className="space-y-7">
      <DetailSection
        label="The Problem"
        icon={<Target className="h-3.5 w-3.5" />}
      >
        {caseStudy.problem}
      </DetailSection>
      <DetailSection
        label="The Solution"
        icon={<Wrench className="h-3.5 w-3.5" />}
      >
        {caseStudy.solution}
      </DetailSection>

      <div>
        <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--color-accent)]">
          Tech Stack
        </h4>
        <ul className="flex flex-wrap gap-2">
          {caseStudy.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 font-mono text-xs text-[var(--color-text-muted)]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <DetailSection
        label="Results & Impact"
        icon={<TrendingUp className="h-3.5 w-3.5" />}
      >
        {caseStudy.results}
      </DetailSection>

      <div className="flex gap-2.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4">
        <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-text-faint)]" />
        <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--color-text-faint)]">
            My role —{" "}
          </span>
          {caseStudy.role}
        </p>
      </div>

      <div>
        <h4 className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--color-accent)]">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Key Highlights
        </h4>
        <ul className="space-y-2.5">
          {caseStudy.highlights.map((point) => (
            <li
              key={point}
              className="flex gap-2.5 leading-relaxed text-[var(--color-text-muted)]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-online)]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-[var(--color-accent)]/30 bg-[var(--color-accent-soft)] p-5">
        <h4 className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--color-accent)]">
          <Lightbulb className="h-3.5 w-3.5" />
          How I Solved It
        </h4>
        <p className="text-sm leading-relaxed text-[var(--color-text)]">
          {caseStudy.conclusion}
        </p>
      </div>
    </div>
  );
}

/** Compact label/value spec strip shown on the collapsed timeline row. */
function FactStrip({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <dl className="mt-6 grid gap-x-6 gap-y-3 border-t border-[var(--color-border)] pt-5 sm:grid-cols-3">
      {caseStudy.facts.map((fact) => (
        <div key={fact.label}>
          <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-text-faint)]">
            {fact.label}
          </dt>
          <dd className="mt-1 text-sm text-[var(--color-text)]">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Modal opened by clicking the timeline image. */
function CaseStudyModal({
  caseStudy,
  open,
  onOpenChange,
}: {
  caseStudy: CaseStudy;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
        <div className="overflow-hidden rounded-2xl border border-[var(--color-border)]">
          <Image
            src={projectImageSrc(caseStudy.image)}
            alt={`${caseStudy.title} screenshot`}
            width={896}
            height={504}
            className="aspect-[16/9] w-full object-cover object-top"
          />
        </div>
        <p className="mt-6 text-center font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
          {caseStudy.category}
          {caseStudy.year ? ` · ${caseStudy.year}` : ""}
        </p>
        <DialogTitle className="mt-2 text-center font-display text-2xl font-semibold tracking-tight">
          {caseStudy.title}
        </DialogTitle>
        <DialogDescription asChild>
          <p className="mt-4 text-center text-[var(--color-text-muted)]">
            {caseStudy.description}
          </p>
        </DialogDescription>
        <div className="mt-8">
          <DetailBody caseStudy={caseStudy} />
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            href={`/projects/${caseStudy.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
          >
            Full case study <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** One alternating row on the timeline. */
function CaseStudyRow({
  caseStudy,
  index,
}: {
  caseStudy: CaseStudy;
  index: number;
}) {
  const imageLeft = index % 2 === 0;
  const [expanded, setExpanded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const color = ROW_COLORS[index % ROW_COLORS.length];

  return (
    <div
      id={caseStudy.slug}
      className="relative scroll-mt-28 pb-16 pl-14 first:pt-0 md:pl-0 md:pb-20"
    >
      {/* Project dot on the spine */}
      <div
        aria-hidden
        className="absolute left-6 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:left-1/2 md:block"
      >
        <span
          className="pulse-ring block h-4 w-4 rounded-full border-2 bg-[var(--color-bg)]"
          style={{ borderColor: color, color }}
        />
      </div>

      <div className="grid items-center gap-8 md:grid-cols-12 md:gap-0">
        {/* Image side */}
        <div
          className={cn(
            "group min-w-0",
            imageLeft
              ? "md:order-1 md:col-span-6 md:pr-14"
              : "md:order-2 md:col-span-6 md:pl-14",
          )}
        >
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="relative block w-full overflow-hidden rounded-2xl border border-[var(--color-border)] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)] md:rounded-3xl"
            style={{ boxShadow: `0 18px 50px -32px ${color}` }}
            aria-label={`Open ${caseStudy.title} case study details`}
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl md:rounded-3xl">
              <Image
                src={projectImageSrc(caseStudy.image)}
                alt={`${caseStudy.title} screenshot`}
                fill
                priority={index === 0}
                className="rounded-2xl object-cover object-top transition-transform duration-500 group-hover:scale-105 md:rounded-3xl"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 rounded-2xl bg-black/0 transition-colors duration-300 group-hover:bg-black/30 md:rounded-3xl" />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm transition-colors group-hover:bg-[var(--color-accent)]">
                <Maximize2 className="h-3 w-3" />
                Open case study
              </span>
            </div>
          </button>
        </div>

        {/* Content side */}
        <div
          className={cn(
            "flex min-w-0 flex-col",
            imageLeft
              ? "md:order-2 md:col-span-6 md:pl-14"
              : "md:order-1 md:col-span-6 md:pr-14",
          )}
        >
          <span
            className="font-mono text-xs uppercase tracking-[0.2em]"
            style={{ color }}
          >
            {index + 1 < 10 ? `0${index + 1}` : index + 1} —{" "}
            {caseStudy.category}
            {caseStudy.year ? ` · ${caseStudy.year}` : ""}
          </span>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="group mt-3 flex min-h-11 w-full items-center justify-between gap-4 text-left"
          >
            <h3
              className="min-w-0 flex-1 break-words font-display text-3xl font-semibold tracking-tight transition-colors md:text-4xl"
              style={{ color }}
            >
              {caseStudy.title}
            </h3>
            <span
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-all duration-300 group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)]",
                expanded &&
                  "rotate-180 border-[var(--color-accent)] text-[var(--color-accent)]",
              )}
            >
              <ChevronDown className="h-4 w-4" />
            </span>
          </button>

          <p className="mt-4 text-lg leading-relaxed text-[var(--color-text-muted)]">
            {caseStudy.description}
          </p>

          {!expanded && (
            <>
              <FactStrip caseStudy={caseStudy} />
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--color-text-faint)]">
                Tap the title for the full breakdown
              </p>
            </>
          )}

          <AnimatePresence initial={false}>
            {expanded && (
              <m.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 border-t border-[var(--color-border)] pt-6">
                  <DetailBody caseStudy={caseStudy} />
                </div>
                <Link
                  href={`/projects/${caseStudy.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
                >
                  Full case study <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <CaseStudyModal
        caseStudy={caseStudy}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}

/**
 * Jump index, the timeline is long, so every study is reachable in one click
 * instead of a scroll hunt. Each chip carries its row's spine color.
 */
function CaseStudyIndex() {
  return (
    <nav aria-label="Case studies" className="mb-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
        Jump to
      </p>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {caseStudies.map((caseStudy, i) => {
          const color = ROW_COLORS[i % ROW_COLORS.length];
          return (
            <li key={caseStudy.slug}>
              <a
                href={`#${caseStudy.slug}`}
                className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 text-sm text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
              >
                <span
                  aria-hidden
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--color-text-faint)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {caseStudy.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Case Studies timeline section. */
export function CaseStudies() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-20 sm:px-8 lg:px-14 xl:px-20">
      <CaseStudyIndex />

      <div className="relative">
        {/* Rainbow spine flowing through the dot colors */}
        <div
          aria-hidden
          className="spine-flow absolute inset-y-0 left-6 w-[3px] -translate-x-1/2 md:left-1/2"
        />

        {/* Start dot (big) */}
        <div
          aria-hidden
          className="relative z-10 flex justify-start pl-6 md:justify-center md:pl-0"
        >
          <span className="pulse-ring -ml-3 h-6 w-6 rounded-full border-4 border-[var(--color-accent)] bg-[var(--color-bg)] text-[var(--color-accent)] md:ml-0" />
        </div>

        <div className="mt-12 md:mt-16">
          {caseStudies.map((caseStudy, i) => (
            <CaseStudyRow
              key={caseStudy.slug}
              caseStudy={caseStudy}
              index={i}
            />
          ))}
        </div>

        {/* End dot (big) */}
        <div
          aria-hidden
          className="relative z-10 flex justify-start pl-6 md:justify-center md:pl-0"
        >
          <span className="pulse-ring -ml-3 h-6 w-6 rounded-full border-4 border-[var(--color-accent)] bg-[var(--color-bg)] text-[var(--color-accent)] md:ml-0" />
        </div>
      </div>
    </section>
  );
}
