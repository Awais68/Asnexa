"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CircleDot,
  Eye,
  FileText,
  Layers,
  PenLine,
  RefreshCw,
  ShieldCheck,
  Terminal,
  UserRound,
  Workflow,
  Zap,
} from "lucide-react";
import {
  fteCapabilities,
  fteCaseStudySlugs,
  fteComparison,
  fteDefinition,
  fteDifferentiators,
  fteEngineering,
  fteFaqs,
  fteGuardrails,
  fteIndustries,
  fteLoop,
  fteProblem,
  fteProcess,
  fteRoles,
  fteStack,
} from "@/pf/data/digital-fte";
import { caseStudies, comparisonRows, serviceDetails } from "@/pf/data/site";
import { Button } from "@/pf/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/pf/components/ui/accordion";
import {
  GsapReveal,
  GsapStagger,
  GsapWords,
  GsapParallax,
  Magnetic,
} from "@/pf/components/motion/gsap-fx";
import { SceneBackdrop } from "@/pf/components/three/scene-backdrop";
import { openConsultation } from "@/pf/lib/consultation";
import { cn, projectImageSrc } from "@/pf/lib/utils";

const service = serviceDetails.find((s) => s.slug === "ai-agent-development")!;

const fteCases = fteCaseStudySlugs
  .map((slug) => caseStudies.find((c) => c.slug === slug))
  .filter((c): c is NonNullable<typeof c> => Boolean(c));

const LOOP_ICONS = [Eye, PenLine, Zap, FileText];

const ENGINEERING_ICONS = [RefreshCw, Layers, Workflow];

const TRACE_TONE: Record<string, string> = {
  obs: "text-[var(--color-accent-2)]",
  think: "text-[var(--color-text-muted)]",
  tool: "text-[var(--color-online)]",
  gate: "text-[var(--color-highlight)]",
  log: "text-[var(--color-text-faint)]",
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
      {children}
    </p>
  );
}

/* ── 01 · Where the hours go ──────────────────────────────── */

function Problem() {
  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <GsapParallax strength={30}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-border)]">
              <Image
                src={fteProblem.image}
                alt={fteProblem.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </GsapParallax>

          <div>
            <GsapReveal y={14}>
              <Eyebrow>{fteProblem.eyebrow}</Eyebrow>
            </GsapReveal>
            <GsapWords
              text={fteProblem.title}
              highlight="The handoffs are."
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <GsapReveal y={16} delay={0.08}>
              <p className="mt-4 text-[var(--color-text-muted)]">
                {fteProblem.description}
              </p>
            </GsapReveal>

            <GsapStagger className="mt-8 space-y-3">
              {fteProblem.items.map((item, i) => (
                <div
                  key={item.title}
                  className="card-glow flex gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                >
                  <span className="font-mono text-[11px] leading-6 text-[var(--color-text-faint)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
                      {item.copy}
                    </p>
                  </div>
                </div>
              ))}
            </GsapStagger>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 02 · What it actually is ─────────────────────────────── */

function Definition() {
  return (
    <section className="bg-aurora-soft relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>{fteDefinition.eyebrow}</Eyebrow>
          </GsapReveal>
          <GsapWords
            text={fteDefinition.title}
            highlight="not a tool you have to drive"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <GsapReveal y={16} delay={0.08}>
            <p className="mt-4 text-[var(--color-text-muted)]">
              {fteDefinition.copy}
            </p>
          </GsapReveal>
        </div>

        <GsapStagger className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {fteDefinition.contrasts.map((c) => (
            <div
              key={c.label}
              className={cn(
                "card-glow flex flex-col rounded-2xl border bg-[var(--color-surface)] p-7",
                c.highlight
                  ? "border-[var(--color-accent)]/50 shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-accent)_14%,transparent)]"
                  : "border-[var(--color-border)]",
              )}
            >
              <p
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.2em]",
                  c.highlight
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-text-faint)]",
                )}
              >
                {c.label}
              </p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-text)]">
                {c.is}
              </p>
              <p className="mt-4 border-t border-[var(--color-border)] pt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {c.not}
              </p>
            </div>
          ))}
        </GsapStagger>
      </div>
    </section>
  );
}

/* ── 03 · The work loop ───────────────────────────────────── */

function Loop() {
  return (
    <section className="relative overflow-hidden border-t border-[var(--color-border)] py-20 lg:py-24">
      <SceneBackdrop
        className="opacity-45"
        count={600}
        radius={5.5}
        shell={false}
      />
      <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <GsapReveal y={14}>
              <Eyebrow>{fteLoop.eyebrow}</Eyebrow>
            </GsapReveal>
            <GsapWords
              text={fteLoop.title}
              highlight="then round again"
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <GsapReveal y={16} delay={0.08}>
              <p className="mt-4 text-[var(--color-text-muted)]">
                {fteLoop.copy}
              </p>
            </GsapReveal>
          </div>

          <GsapReveal y={26} delay={0.1}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--color-border)]">
              <Image
                src={fteLoop.image}
                alt={fteLoop.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
                One loop · four stages · every pass logged
              </figcaption>
            </div>
          </GsapReveal>
        </div>

        {/* Four stages */}
        <GsapStagger className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-4">
          {fteLoop.steps.map((step, i) => {
            const Icon = LOOP_ICONS[i] ?? CircleDot;
            return (
              <div key={step.name} className="bg-[var(--color-surface)] p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-accent)]/35 bg-[var(--color-accent)]/10">
                  <Icon className="h-4.5 w-4.5 text-[var(--color-accent)]" />
                </div>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                  Stage {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold">
                  {step.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[var(--color-accent)]">
                  {step.tag}
                </p>
                <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                  {step.copy}
                </p>
              </div>
            );
          })}
        </GsapStagger>

        {/* Illustrative trace */}
        <GsapReveal y={22} delay={0.06}>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]">
            <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-5 py-3">
              <Terminal className="h-3.5 w-3.5 text-[var(--color-text-faint)]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                Agent trace · shape of one pass
              </span>
            </div>
            <div className="overflow-x-auto">
              <ul className="min-w-max space-y-2 px-5 py-5 font-mono text-xs">
                {fteLoop.trace.map((line) => (
                  <li key={line.text} className="flex gap-4">
                    <span className="w-14 shrink-0 text-[var(--color-text-faint)]">
                      {line.kind}
                    </span>
                    <span className={TRACE_TONE[line.kind]}>{line.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GsapReveal>

        <GsapReveal y={14} delay={0.08}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-[var(--color-text-muted)]">
            {fteLoop.exit}
          </p>
        </GsapReveal>
      </div>
    </section>
  );
}

/* ── 04 · Loop, harness, and graph engineering ────────────── */

function Engineering() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <div>
            <GsapReveal y={14}>
              <Eyebrow>{fteEngineering.eyebrow}</Eyebrow>
            </GsapReveal>
            <GsapWords
              text={fteEngineering.title}
              highlight="that decide reliability"
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <GsapReveal y={16} delay={0.08}>
              <p className="mt-4 text-[var(--color-text-muted)]">
                {fteEngineering.copy}
              </p>
            </GsapReveal>
          </div>

          <GsapParallax strength={26}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--color-border)]">
              <Image
                src={fteEngineering.image}
                alt={fteEngineering.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
                Nodes · conditions · checkpointed state
              </figcaption>
            </div>
          </GsapParallax>
        </div>

        <GsapStagger className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] lg:grid-cols-3">
          {fteEngineering.layers.map((layer, i) => {
            const Icon = ENGINEERING_ICONS[i] ?? CircleDot;
            return (
              <div key={layer.name} className="bg-[var(--color-surface)]">
                <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--color-border)]">
                  <Image
                    src={layer.image}
                    alt={layer.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[var(--color-surface)] to-transparent" />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-accent)]/35 bg-[var(--color-accent)]/10">
                      <Icon className="h-4.5 w-4.5 text-[var(--color-accent)]" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                      Layer {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold">
                    {layer.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[var(--color-accent)]">
                    {layer.tag}
                  </p>
                  <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                    {layer.copy}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-[var(--color-border)] pt-5">
                    {layer.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
                        <span className="text-[var(--color-text-muted)]">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </GsapStagger>

        <GsapReveal y={14} delay={0.08}>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-[var(--color-text-muted)]">
            {fteEngineering.note}
          </p>
        </GsapReveal>
      </div>
    </section>
  );
}

/* ── 05 · Roles you can staff ─────────────────────────────── */

function Roles() {
  return (
    <section
      id="fte-roles"
      className="bg-aurora-soft relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24"
    >
      <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>Roles you can staff</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="Seven Jobs a Digital FTE Can Hold Down"
            highlight="hold down"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <GsapReveal y={16} delay={0.08}>
            <p className="mt-4 text-[var(--color-text-muted)]">
              Each of these is scoped as a role with a written boundary, not a
              feature bolted onto an existing tool. Most engagements start with
              one and add the next once it is running unattended.
            </p>
          </GsapReveal>
        </div>

        <div className="mt-16 space-y-16 lg:space-y-24">
          {fteRoles.map((role, i) => {
            const flipped = i % 2 === 1;
            return (
              <div
                key={role.title}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <GsapReveal
                  y={30}
                  x={flipped ? 30 : -30}
                  className={cn(flipped && "lg:order-2")}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                    <Image
                      src={role.image}
                      alt={role.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </GsapReveal>

                <GsapReveal
                  y={24}
                  delay={0.06}
                  className={cn(flipped && "lg:order-1")}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                    Role {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                    {role.title}
                  </h3>
                  <p className="mt-4 text-[var(--color-text-muted)]">
                    {role.copy}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {role.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        <span className="text-[var(--color-text-muted)]">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </GsapReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── 06 · Mid CTA ─────────────────────────────────────────── */

function MidCta() {
  return (
    <section className="border-t border-[var(--color-border)] py-16">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <GsapReveal y={20}>
          <div className="relative overflow-hidden rounded-2xl border border-[var(--color-accent)]/30 bg-[var(--color-surface)]">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.5fr)]">
              <div className="relative px-8 py-10 sm:px-12">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--color-accent)]/14 via-transparent to-transparent" />
                <div className="relative">
                  <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    Not Sure Which Role Should Go Autonomous First?
                  </h2>
                  <p className="mt-3 max-w-lg text-[var(--color-text-muted)]">
                    Bring the process you want off your team&apos;s desk. You
                    leave the call knowing what it would cost to run, what it
                    would take to build, and whether an agent is even the right
                    answer.
                  </p>
                  <Magnetic>
                    <Button
                      size="lg"
                      className="mt-8"
                      onClick={() => openConsultation("fte-mid-cta")}
                    >
                      Book a free scoping call
                    </Button>
                  </Magnetic>
                </div>
              </div>
              <div className="relative min-h-56 border-t border-[var(--color-border)] lg:border-l lg:border-t-0">
                <Image
                  src="/agentic-ai/partnership-model.jpg"
                  alt="A human and a robotic hand meeting on a working agreement"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-[var(--color-surface)] to-transparent" />
              </div>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}

/* ── 07 · Case studies ────────────────────────────────────── */

function Cases() {
  if (fteCases.length === 0) return null;

  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>Shipped work</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="Systems Already Running This Way"
            highlight="already running"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>

        <GsapStagger className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {fteCases.map((cs) => (
            <Link
              key={cs.slug}
              href={`/projects/${cs.slug}`}
              className="card-glow group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--color-border)]">
                <Image
                  src={projectImageSrc(cs.image)}
                  alt={cs.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
                  <span>{cs.category}</span>
                  <span>·</span>
                  <span>{cs.year}</span>
                </div>
                <h3 className="mt-3 flex items-start justify-between gap-3 font-display text-lg font-semibold">
                  {cs.title}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--color-text-faint)] transition-colors group-hover:text-[var(--color-accent)]" />
                </h3>
                <p className="mt-2.5 flex-1 text-sm text-[var(--color-text-muted)]">
                  {cs.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cs.stack.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--color-border)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </GsapStagger>
      </div>
    </section>
  );
}

/* ── 08 · Capability table ────────────────────────────────── */

function Capabilities() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>{fteCapabilities.eyebrow}</Eyebrow>
          </GsapReveal>
          <GsapWords
            text={fteCapabilities.title}
            highlight="whether it ships"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <GsapReveal y={16} delay={0.08}>
            <p className="mt-4 text-[var(--color-text-muted)]">
              {fteCapabilities.copy}
            </p>
          </GsapReveal>
        </div>

        <GsapReveal y={24} delay={0.06}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <div className="hidden grid-cols-[minmax(0,0.36fr)_minmax(0,1fr)] gap-6 border-b border-[var(--color-border)] px-7 py-4 sm:grid">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                Capability
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                What it means for you
              </p>
            </div>
            <ul>
              {fteCapabilities.rows.map((row) => (
                <li
                  key={row.capability}
                  className="grid grid-cols-1 gap-2 border-b border-[var(--color-border)] px-7 py-5 last:border-b-0 transition-colors hover:bg-[var(--color-surface-hover)] sm:grid-cols-[minmax(0,0.36fr)_minmax(0,1fr)] sm:gap-6"
                >
                  <p className="font-display text-sm font-semibold">
                    {row.capability}
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {row.meaning}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}

/* ── 09 · Human vs Digital FTE ────────────────────────────── */

function Comparison() {
  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>{fteComparison.eyebrow}</Eyebrow>
          </GsapReveal>
          <GsapWords
            text={fteComparison.title}
            highlight="where a person still wins"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <GsapReveal y={16} delay={0.08}>
            <p className="mt-4 text-[var(--color-text-muted)]">
              {fteComparison.copy}
            </p>
          </GsapReveal>
        </div>

        <GsapReveal y={24} delay={0.06}>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="w-1/4 px-6 py-4 text-left font-mono text-[10px] font-normal uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                    <span className="sr-only">Factor</span>
                  </th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] font-normal uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                    Human hire
                  </th>
                  <th className="px-6 py-4 text-left font-mono text-[10px] font-normal uppercase tracking-[0.2em] text-[var(--color-accent)]">
                    Digital FTE
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-[var(--color-border)] last:border-b-0 transition-colors hover:bg-[var(--color-surface-hover)]"
                  >
                    <td className="px-6 py-4 font-display font-semibold">
                      {row.label}
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">
                      {row.human}
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text)]">
                      {row.agent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GsapReveal>

        <GsapStagger className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
            <div className="flex items-center gap-2.5">
              <UserRound className="h-4 w-4 text-[var(--color-text-muted)]" />
              <h3 className="font-display text-base font-semibold">
                Keep This With a Person
              </h3>
            </div>
            <ul className="mt-5 space-y-2.5">
              {fteComparison.humanWins.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <CircleDot className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-text-faint)]" />
                  <span className="text-[var(--color-text-muted)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--color-accent)]/35 bg-[var(--color-surface)] p-7">
            <div className="flex items-center gap-2.5">
              <Zap className="h-4 w-4 text-[var(--color-accent)]" />
              <h3 className="font-display text-base font-semibold">
                Hand This to the Agent
              </h3>
            </div>
            <ul className="mt-5 space-y-2.5">
              {fteComparison.agentWins.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
                  <span className="text-[var(--color-text-muted)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </GsapStagger>
      </div>
    </section>
  );
}

/* ── 10 · Industries ──────────────────────────────────────── */

function Industries() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <GsapReveal y={14}>
              <Eyebrow>Industries</Eyebrow>
            </GsapReveal>
            <GsapWords
              text={fteIndustries.title}
              highlight="usually lands"
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <GsapReveal y={16} delay={0.08}>
              <p className="mt-4 text-[var(--color-text-muted)]">
                {fteIndustries.copy}
              </p>
            </GsapReveal>
            <GsapReveal y={16} delay={0.14}>
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {fteIndustries.pills.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)]/50 hover:text-[var(--color-text)]"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </GsapReveal>
          </div>

          <GsapParallax strength={30} className="lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-border)]">
              <Image
                src={fteIndustries.image}
                alt={fteIndustries.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </GsapParallax>
        </div>
      </div>
    </section>
  );
}

/* ── 11 · Stack ───────────────────────────────────────────── */

function Stack() {
  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <GsapParallax strength={26}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-border)]">
              <Image
                src={fteStack.image}
                alt={fteStack.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </GsapParallax>

          <div>
            <GsapReveal y={14}>
              <Eyebrow>Tech stack</Eyebrow>
            </GsapReveal>
            <GsapWords
              text={fteStack.title}
              highlight="behind the role"
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <GsapReveal y={16} delay={0.08}>
              <p className="mt-4 text-[var(--color-text-muted)]">
                {fteStack.copy}
              </p>
            </GsapReveal>

            <GsapStagger className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {fteStack.groups.map((g) => (
                <div
                  key={g.label}
                  className="card-glow rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
                    {g.label}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {g.items.join(" · ")}
                  </p>
                </div>
              ))}
            </GsapStagger>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 12 · Process ─────────────────────────────────────────── */

function Process() {
  return (
    <section className="bg-aurora-soft relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="relative mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>How the build runs</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="Seven Steps From Role Audit to Handover"
            highlight="to handover"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <GsapReveal y={16} delay={0.08}>
            <p className="mt-4 text-[var(--color-text-muted)]">
              Every stage has an exit you can take if the numbers stop making
              sense. Nothing is built before you have approved what it is for.
            </p>
          </GsapReveal>
        </div>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-[19px] top-2 bottom-2 w-px bg-[var(--color-border)] sm:left-1/2"
          />
          <GsapStagger className="space-y-8">
            {fteProcess.map((step, i) => (
              <div
                key={step.title}
                className={cn(
                  "relative pl-14 sm:w-1/2 sm:pl-0",
                  i % 2 === 0
                    ? "sm:pr-12 sm:text-right"
                    : "sm:ml-auto sm:pl-12",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-bg)] font-mono text-[10px] text-[var(--color-accent)]",
                    "left-0",
                    i % 2 === 0
                      ? "sm:left-auto sm:-right-[18px]"
                      : "sm:-left-[18px]",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                  {step.copy}
                </p>
              </div>
            ))}
          </GsapStagger>
        </div>
      </div>
    </section>
  );
}

/* ── 13 · Guardrails + why me ─────────────────────────────── */

function Guardrails() {
  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>Control</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="Autonomy Your Security Review Will Actually Approve"
            highlight="will actually approve"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>

        <GsapReveal y={24} delay={0.06}>
          <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)]">
            <div className="p-8 sm:p-10">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[var(--color-accent)]" />
                <h3 className="font-display text-xl font-semibold">
                  {fteGuardrails.title}
                </h3>
              </div>
              <p className="mt-3 text-[var(--color-text-muted)]">
                {fteGuardrails.copy}
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {fteGuardrails.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    <span className="text-[var(--color-text-muted)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative min-h-56 border-t border-[var(--color-border)] lg:border-l lg:border-t-0">
              <Image
                src={fteGuardrails.image}
                alt={fteGuardrails.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-[var(--color-surface)] to-transparent" />
            </div>
          </div>
        </GsapReveal>

        <GsapStagger className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {fteDifferentiators.map((d) => (
            <div
              key={d.title}
              className="card-glow rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
            >
              <h3 className="font-display text-lg font-semibold">{d.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                {d.copy}
              </p>
            </div>
          ))}
        </GsapStagger>
      </div>
    </section>
  );
}

/* ── 14 · Pricing ─────────────────────────────────────────── */

function Pricing() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>Engagements</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="Three Ways to Put One on the Payroll"
            highlight="on the payroll"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>

        <GsapStagger className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {service.pricing.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "card-glow flex flex-col rounded-2xl border bg-[var(--color-surface)] p-7",
                tier.popular
                  ? "border-[var(--color-accent)]/50"
                  : "border-[var(--color-border)]",
              )}
            >
              {tier.popular && (
                <span className="mb-4 self-start rounded-full bg-[var(--color-accent)]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)]">
                  Most common
                </span>
              )}
              <h3 className="font-display text-lg font-semibold">
                {tier.name}
              </h3>
              <p className="mt-3 flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-semibold">
                  {tier.price}
                </span>
                <span className="font-mono text-xs text-[var(--color-text-faint)]">
                  {tier.unit}
                </span>
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    <span className="text-[var(--color-text-muted)]">{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant={tier.popular ? "primary" : "outline"}
                className="mt-7 w-full"
                onClick={() => openConsultation(`fte-pricing-${tier.name}`)}
              >
                Discuss this scope
              </Button>
            </div>
          ))}
        </GsapStagger>
      </div>
    </section>
  );
}

/* ── 15 · FAQ + closing CTA ───────────────────────────────── */

function FaqAndCta() {
  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <GsapReveal y={14}>
          <Eyebrow>Digital FTEs, answered</Eyebrow>
        </GsapReveal>
        <GsapWords
          text="The Questions That Come Up on the First Call"
          highlight="the first call"
          className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
        />

        <GsapReveal y={20} delay={0.08}>
          <Accordion type="single" collapsible className="mt-10">
            {fteFaqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </GsapReveal>

        <GsapReveal y={24} delay={0.1}>
          <div className="bg-aurora-soft relative mt-16 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center sm:p-12">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              An Employee That Finishes the Work. Not Another Pilot.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-[var(--color-text-muted)]">
              Bring one role. You get a written scope, an honest cost, and a
              straight answer on whether it should be an agent at all, before
              anyone commits to a build.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Magnetic>
                <Button
                  size="lg"
                  onClick={() => openConsultation("fte-footer")}
                >
                  Book a free scoping call
                </Button>
              </Magnetic>
              <Link href="/projects?filter=case-studies">
                <Button variant="outline" size="lg">
                  See the case studies
                </Button>
              </Link>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}

export function DigitalFtePageContent() {
  return (
    <>
      <Problem />
      <Definition />
      <Loop />
      <Engineering />
      <Roles />
      <MidCta />
      <Cases />
      <Capabilities />
      <Comparison />
      <Industries />
      <Stack />
      <Process />
      <Guardrails />
      <Pricing />
      <FaqAndCta />
    </>
  );
}
