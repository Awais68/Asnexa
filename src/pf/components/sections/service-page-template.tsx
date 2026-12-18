"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail } from "lucide-react";

import type { ServicePageContent, Stat } from "@/pf/data/service-pages";
import { profile, projects, serviceDetails, type ServiceDetail } from "@/pf/data/site";
import { accentHex, accentVars, type AccentKey } from "@/pf/lib/accents";
import { cn, projectImageSrc } from "@/pf/lib/utils";
import { buttonVariants } from "@/pf/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/pf/components/ui/tabs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/pf/components/ui/accordion";
import { CtaBand } from "@/pf/components/cta-band";
import {
  GsapReveal,
  GsapStagger,
  GsapWords,
  Magnetic,
} from "@/pf/components/motion/gsap-fx";
import { openConsultation } from "@/pf/lib/consultation";

/**
 * Hero artwork per service. The square used to be a live WebGL scene; it now
 * shows a photograph, and a page without an entry here keeps the scene. The
 * images marked TODO in Prompt.md are stand-ins until bespoke art lands.
 */
const HERO_ART: Record<string, { src: string; alt: string }> = {
  "nextjs-saas-development": {
    src: "/agentic-ai/web-app-development-services.webp",
    alt: "Production SaaS dashboard built with Next.js",
  },
  "custom-agents-automation": {
    src: "/agentic-ai/robot-chat-laptop.webp",
    alt: "AI agent assisting a person working at a laptop",
  },
  "cms-ecommerce": {
    src: "/agentic-ai/headless-cms-editor.jpg",
    alt: "Headless CMS editor beside a live storefront preview",
  },
  "technical-consulting-mvp": {
    src: "/agentic-ai/ai-poc-mvp.jpg",
    alt: "Team scoping an AI proof of concept into an MVP",
  },
  "api-development-integration": {
    src: "/agentic-ai/ai-integration.jpg",
    alt: "Systems connected through APIs and integrations",
  },
  "generative-ai-development": {
    src: "/agentic-ai/genai-hand-hologram.webp",
    alt: "Generative AI capabilities floating above an open hand",
  },
  "rag-chatbot-development": {
    src: "/agentic-ai/humanoid-ai-laptop.webp",
    alt: "AI assistant answering questions from a knowledge base",
  },
  "voice-ai-agents": {
    src: "/agentic-ai/voice-assistant-services.jpg",
    alt: "Voice AI agent handling a spoken conversation",
  },
};

// WebGL only makes sense in the browser, and the hero must not block first paint.
const ServiceScene = dynamic(() => import("@/pf/components/three/service-scene"), {
  ssr: false,
});

/* ── shared bits ───────────────────────────────────────────── */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--svc)]">
      {children}
    </p>
  );
}

function SectionHead({
  eyebrow,
  title,
  highlight,
  intro,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-5xl")} data-align={align}>
      <GsapReveal y={14}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </GsapReveal>
      <GsapWords
        text={title}
        highlight={highlight}
        highlightClassName="text-[var(--svc)]"
        className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
      />
      <GsapReveal y={16} delay={0.08}>
        <p
          className={cn(
            "mt-4 max-w-2xl text-[var(--color-text-muted)]",
            align === "center" && "mx-auto"
          )}
        >
          {intro}
        </p>
      </GsapReveal>
    </div>
  );
}

function StatRow({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <GsapStagger
      className={cn(
        // Flex, not a fixed column count: a four- or five-stat row used to
        // leave empty cells rendering as bare border colour.
        "flex flex-wrap gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)]",
        className
      )}
    >
      {stats.map((s) => (
        <div
          key={s.label}
          className="min-w-[200px] flex-1 basis-[240px] bg-[var(--color-surface)] px-6 py-6"
        >
          <p className="font-display text-3xl font-semibold tracking-tight text-[var(--svc)]">
            {s.value}
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-faint)]">
            {s.label}
          </p>
        </div>
      ))}
    </GsapStagger>
  );
}

/** Photos render clean — no wash over them. Captions carry their own chip. */
function Figure({
  src,
  alt,
  caption,
  ratio = "aspect-[4/3]",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority,
}: {
  src: string;
  alt: string;
  caption?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]",
        ratio
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
      {caption && (
        <figcaption className="absolute bottom-4 left-4 right-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function CtaButtons({ label }: { label: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Magnetic>
        <button
          type="button"
          onClick={() => openConsultation("service-page")}
          className={buttonVariants({ size: "lg" })}
        >
          {label}
          <ArrowRight className="h-4 w-4" />
        </button>
      </Magnetic>
      <a
        href={`mailto:${profile.email}?subject=Project%20Inquiry&body=Hi%20AsNexa%20team%2C%0A%0A`}
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        <Mail className="h-4 w-4" />
        Email us
      </a>
    </div>
  );
}

/* ── 01 · Hero ─────────────────────────────────────────────── */

function Hero({
  content,
  accent,
}: {
  content: ServicePageContent;
  /** Real hex — THREE cannot resolve a CSS custom property. */
  accent: string;
}) {
  const { hero, scene } = content;
  const art = HERO_ART[content.slug];
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-[1560px] px-6 pb-16 pt-20 sm:px-8 lg:px-12 lg:pb-24 lg:pt-28">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <GsapReveal y={14}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--svc)]" />
                {hero.badge}
              </span>
            </GsapReveal>

            <GsapWords
              as="h1"
              text={hero.title}
              highlight={hero.highlight}
              highlightClassName="text-[var(--svc)]"
              className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]"
            />

            <GsapReveal y={18} delay={0.1}>
              <p className="mt-6 max-w-xl text-lg text-[var(--color-text-muted)]">
                {hero.description}
              </p>
            </GsapReveal>

            <GsapReveal y={18} delay={0.16}>
              <div className="mt-8">
                <CtaButtons label="Book a free consultation" />
              </div>
            </GsapReveal>
          </div>

          <GsapReveal y={30} delay={0.12}>
            <div className="relative">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]">
                {art ? (
                  <Image
                    src={art.src}
                    alt={art.alt}
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 680px, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <ServiceScene variant={scene} accent={accent} className="absolute inset-0" />
                )}
                <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85">
                  {hero.badge}
                </span>
              </div>

              {hero.photo && (
                <figure className="absolute -bottom-6 right-4 w-[46%] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl sm:right-6 lg:-bottom-8 lg:-right-4 lg:w-[44%]">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={hero.photo.src}
                      alt={hero.photo.alt}
                      fill
                      loading="eager"
                      sizes="(min-width: 1024px) 320px, 46vw"
                      className="object-cover"
                    />
                  </div>
                </figure>
              )}
            </div>
          </GsapReveal>
        </div>

        <StatRow stats={hero.stats} className="mt-16" />
      </div>
    </section>
  );
}

/* ── 02 · Tooling strip ────────────────────────────────────── */

function Tooling({ tooling }: { tooling: ServicePageContent["tooling"] }) {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] py-10">
      <div className="mx-auto flex max-w-[1560px] flex-col gap-6 px-6 sm:px-8 lg:flex-row lg:items-center lg:gap-12 lg:px-12">
        <p className="max-w-xs shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-faint)]">
          {tooling.label}
        </p>
        <GsapStagger className="flex flex-wrap gap-2" y={12} stagger={0.04}>
          {tooling.items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]"
            >
              {item}
            </span>
          ))}
        </GsapStagger>
      </div>
    </section>
  );
}

/* ── 03 · Problem (sticky fold stack) ──────────────────────── */

function Problem({ problem }: { problem: ServicePageContent["problem"] }) {
  return (
    <section className="border-b border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left rail stays put while the stack folds past it. */}
          <div className="lg:sticky lg:top-32">
            <SectionHead
              eyebrow={problem.eyebrow}
              title={problem.title}
              highlight={problem.highlight}
              intro={problem.intro}
            />

            <GsapReveal y={16} delay={0.1}>
              <p className="mt-7 border-l-2 border-[var(--svc)] pl-5 text-[var(--color-text-muted)]">
                {problem.closing}
              </p>
            </GsapReveal>

            <GsapReveal y={20} delay={0.14}>
              <div className="mt-9">
                <Figure
                  src={problem.image}
                  alt={problem.imageAlt}
                  caption={problem.caption}
                  ratio="aspect-[16/10]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </GsapReveal>
          </div>

          {/* The stack. Each card sticks a little lower than the one before
              it, so scrolling folds them into a deck instead of scrolling a
              plain list past the reader. */}
          <div>
            <GsapReveal y={14}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-faint)]">
                {problem.listTitle}
              </p>
            </GsapReveal>

            <ul className="mt-6 space-y-5 pb-4">
              {problem.items.map((item, i) => (
                <li
                  key={item.title}
                  className="sticky"
                  style={{ top: `calc(7.5rem + ${i * 1.35}rem)` }}
                >
                  <div className="group flex items-start gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-[0_24px_50px_-32px_rgba(0,0,0,0.85)] transition-colors duration-300 hover:border-[var(--svc)] sm:p-9">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[var(--color-text-muted)]">
                        {item.copy}
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-4xl font-bold leading-none tabular-nums text-[var(--svc)] sm:text-5xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <StatRow stats={problem.stats} className="mt-16" />
      </div>
    </section>
  );
}

/* ── 04 · Offerings (vertical numbered tabs) ───────────────── */

function Offerings({
  offerings,
}: {
  offerings: ServicePageContent["offerings"];
}) {
  const [active, setActive] = useState(0);
  const item = offerings.items[active];

  return (
    <section className="border-b border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHead
          eyebrow={offerings.eyebrow}
          title={offerings.title}
          highlight={offerings.highlight}
          intro={offerings.intro}
        />

        <GsapReveal y={24} delay={0.08}>
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)]">
            {/* Index */}
            <ul className="bg-[var(--color-bg-soft)]">
              {offerings.items.map((o, i) => {
                const isActive = i === active;
                return (
                  <li key={o.name}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={isActive}
                      className={cn(
                        "flex w-full items-center gap-4 border-b border-[var(--color-border)] px-6 py-5 text-left transition-colors last:border-b-0",
                        isActive
                          ? "bg-[var(--color-surface)] text-[var(--color-text)]"
                          : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[11px] tabular-nums",
                          isActive
                            ? "text-[var(--svc)]"
                            : "text-[var(--color-text-faint)]"
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-base font-medium">
                        {o.name}
                      </span>
                      <ArrowRight
                        className={cn(
                          "ml-auto h-4 w-4 shrink-0 transition-opacity",
                          isActive
                            ? "text-[var(--svc)] opacity-100"
                            : "opacity-0"
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Detail */}
            <div className="bg-[var(--color-surface)] p-8 lg:p-10">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                Service {String(active + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                {item.name}
              </h3>
              <p className="mt-4 text-[var(--color-text-muted)]">{item.copy}</p>
              <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {item.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--svc)]" />
                    <span className="text-[var(--color-text-muted)]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}

/* ── 05 · Expertise (dark band) ────────────────────────────── */

function Expertise({
  expertise,
}: {
  expertise: ServicePageContent["expertise"];
}) {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHead
          eyebrow={expertise.eyebrow}
          title={expertise.title}
          highlight={expertise.highlight}
          intro={expertise.intro}
          align="center"
        />

        <Tabs defaultValue={expertise.groups[0]?.name} className="mt-12">
          <div className="flex justify-center overflow-x-auto pb-2">
            <TabsList className="flex-nowrap">
              {expertise.groups.map((g) => (
                <TabsTrigger
                  key={g.name}
                  value={g.name}
                  className="whitespace-nowrap data-[state=active]:bg-[var(--svc)]"
                >
                  {g.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {expertise.groups.map((g) => (
            <TabsContent key={g.name} value={g.name} className="mt-10">
              <div className="max-w-5xl">
                <p className="text-[var(--color-text-muted)]">{g.copy}</p>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {g.chips.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

/* ── 06 · Capabilities (alternating rows) ──────────────────── */

function Capabilities({
  capabilities,
}: {
  capabilities: ServicePageContent["capabilities"];
}) {
  return (
    <section className="border-b border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHead
          eyebrow={capabilities.eyebrow}
          title={capabilities.title}
          highlight={capabilities.highlight}
          intro={capabilities.intro}
        />

        <div className="mt-16 space-y-20">
          {capabilities.items.map((item, i) => {
            const flipped = i % 2 === 1;
            return (
              <div
                key={item.title}
                className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
              >
                <GsapReveal
                  y={26}
                  className={cn(flipped && "lg:order-2")}
                >
                  <Figure
                    src={item.image}
                    alt={item.alt}
                    caption={item.caption}
                    ratio="aspect-[16/10]"
                  />
                </GsapReveal>

                <GsapReveal
                  y={24}
                  delay={0.06}
                  className={cn(flipped && "lg:order-1")}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                    Capability {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[var(--color-text-muted)]">
                    {item.copy}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--svc)]" />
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

/* ── 07 · Mid CTA ──────────────────────────────────────────── */

function MidCta({ midCta }: { midCta: ServicePageContent["midCta"] }) {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] py-16">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <GsapReveal y={20}>
          <div className="flex flex-col gap-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {midCta.title}
              </h2>
              <p className="mt-3 text-[var(--color-text-muted)]">
                {midCta.copy}
              </p>
            </div>
            <CtaButtons label={midCta.label} />
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}

/* ── 08 · Work ─────────────────────────────────────────────── */

function Work({
  work,
  workSlugs,
}: {
  work: ServicePageContent["work"];
  workSlugs: string[];
}) {
  const picks = workSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (picks.length === 0) return null;

  return (
    <section className="border-b border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHead
          eyebrow={work.eyebrow}
          title={work.title}
          highlight={work.highlight}
          intro={work.intro}
          align="center"
        />

        <GsapStagger className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {picks.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors hover:border-[var(--svc)]"
            >
              {p.images?.[0] && (
                <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--color-border)]">
                  <Image
                    src={projectImageSrc(p.images[0])}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                    {p.category}
                    {p.year ? ` · ${p.year}` : ""}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--color-text-faint)] transition-colors group-hover:text-[var(--svc)]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-[var(--color-text-muted)]">
                  {p.problem ?? p.description}
                </p>
                {p.stack && p.stack.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </GsapStagger>

        <GsapReveal y={16} delay={0.08}>
          <div className="mt-10">
            <Link
              href="/projects"
              className={buttonVariants({ variant: "outline" })}
            >
              See all work
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}

/* ── 09 · Industries ───────────────────────────────────────── */

function Industries({
  industries,
}: {
  industries: ServicePageContent["industries"];
}) {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHead
          eyebrow={industries.eyebrow}
          title={industries.title}
          highlight={industries.highlight}
          intro={industries.intro}
          align="center"
        />

        <Tabs defaultValue={industries.items[0]?.name} className="mt-12">
          <div className="flex justify-center overflow-x-auto pb-2">
            <TabsList className="flex-nowrap">
              {industries.items.map((it) => (
                <TabsTrigger
                  key={it.name}
                  value={it.name}
                  className="whitespace-nowrap data-[state=active]:bg-[var(--svc)]"
                >
                  {it.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {industries.items.map((it) => (
            <TabsContent key={it.name} value={it.name} className="mt-10">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
                <Figure
                  src={it.image}
                  alt={it.alt}
                  ratio="aspect-[16/10]"
                />
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {it.name}
                  </h3>
                  <p className="mt-4 text-[var(--color-text-muted)]">
                    {it.copy}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {it.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--svc)]" />
                        <span className="text-[var(--color-text-muted)]">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

/* ── 10 · Process ──────────────────────────────────────────── */

function Process({ process }: { process: ServicePageContent["process"] }) {
  return (
    <section className="border-b border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHead
          eyebrow={process.eyebrow}
          title={process.title}
          highlight={process.highlight}
          intro={process.intro}
          align="center"
        />

        {/* Flex-wrap rather than a 3-column grid: with 5 or 7 steps the grid
            left one or two empty cells at the end, which read as a hole in
            the panel. Here the last row's cards simply grow to fill it. */}
        <GsapStagger className="mt-14 flex flex-wrap gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)]">
          {process.steps.map((s, i) => (
            <div
              key={s.title}
              className="min-w-[280px] flex-1 basis-[340px] bg-[var(--color-surface)] p-8"
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-xs tabular-nums"
                style={{
                  borderColor: "var(--svc-ring)",
                  background: "var(--svc-soft)",
                  color: "var(--svc)",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-lg font-semibold">
                {s.title}
              </h3>
              <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                {s.copy}
              </p>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-faint)]">
                Deliverables
              </p>
              <ul className="mt-3 space-y-2">
                {s.outputs.map((o) => (
                  <li
                    key={o}
                    className="flex gap-2 text-sm text-[var(--color-text-muted)]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--svc)]" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </GsapStagger>
      </div>
    </section>
  );
}

/* ── 11 · Why ──────────────────────────────────────────────── */

function Why({ why }: { why: ServicePageContent["why"] }) {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHead
          eyebrow={why.eyebrow}
          title={why.title}
          highlight={why.highlight}
          intro={why.intro}
        />

        <GsapStagger className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {why.points.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7"
            >
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                {p.copy}
              </p>
            </div>
          ))}
        </GsapStagger>

        <StatRow stats={why.stats} className="mt-12" />
      </div>
    </section>
  );
}

/* ── 12 · FAQ ──────────────────────────────────────────────── */

function Faq({ service }: { service: ServiceDetail }) {
  if (!service.faqs?.length) return null;
  return (
    <section className="border-b border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12">
        <GsapReveal y={14}>
          <Eyebrow>Frequently asked</Eyebrow>
        </GsapReveal>
        <GsapWords
          text="Questions People Ask Before We Start"
          highlight="before we start"
          highlightClassName="text-[var(--svc)]"
          className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
        />
        <GsapReveal y={18} delay={0.08}>
          <Accordion type="single" collapsible className="mt-10 w-full">
            {service.faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`faq-${i}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </GsapReveal>
      </div>
    </section>
  );
}

/* ── page ──────────────────────────────────────────────────── */

export function ServicePageTemplate({
  content,
}: {
  content: ServicePageContent;
}) {
  const service = serviceDetails.find((s) => s.slug === content.slug);
  const accent: AccentKey = service?.accent ?? "violet";

  return (
    <div style={accentVars(accent)}>
      <Hero content={content} accent={accentHex[accent]} />
      <Tooling tooling={content.tooling} />
      <Problem problem={content.problem} />
      <Offerings offerings={content.offerings} />
      <Expertise expertise={content.expertise} />
      <Capabilities capabilities={content.capabilities} />
      <MidCta midCta={content.midCta} />
      <Work work={content.work} workSlugs={content.workSlugs} />
      <Industries industries={content.industries} />
      <Process process={content.process} />
      <Why why={content.why} />
      {service && <Faq service={service} />}
      <CtaBand
        heading={content.bottomCta.title}
        gradientWord=""
        subtext={content.bottomCta.copy}
      />
    </div>
  );
}
