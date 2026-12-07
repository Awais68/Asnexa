"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, MinusCircle } from "lucide-react";
import {
  skillsHero,
  stackBoundaries,
  stackGroups,
  stackInPractice,
  type StackItem,
} from "@/pf/data/skills";
import { skillIconMap } from "@/pf/lib/skill-icons";
import { Button } from "@/pf/components/ui/button";
import {
  GsapReveal,
  GsapStagger,
  GsapWords,
  GsapCounter,
  Magnetic,
} from "@/pf/components/motion/gsap-fx";
import { SkillsBackdrop } from "@/pf/components/skills-backdrop";
import { TechMarquee } from "@/pf/components/sections/tech-marquee";
import { openConsultation } from "@/pf/lib/consultation";
import { cn } from "@/pf/lib/utils";

const TOTAL_TOOLS = stackGroups.reduce((n, g) => n + g.items.length, 0);

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
      {children}
    </p>
  );
}

function ToolIcon({ item }: { item: StackItem }) {
  const Icon = skillIconMap[item.icon];
  if (!Icon) {
    return (
      <span
        className="font-mono text-[11px] font-semibold"
        style={{ color: item.color }}
      >
        {item.name.slice(0, 2).toUpperCase()}
      </span>
    );
  }
  return <Icon className="h-5 w-5" style={{ color: item.color }} />;
}

/* ── Hero ─────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="skills-hero relative overflow-hidden pt-36 pb-20">
      {/* Live stack graph, painted from the page's own tool colours. */}
      <SkillsBackdrop className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />

      <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <GsapReveal y={14}>
            <Eyebrow>{skillsHero.eyebrow}</Eyebrow>
          </GsapReveal>

          <GsapWords
            as="h1"
            text={skillsHero.title}
            highlight="shipped on this site"
            className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl"
          />

          <GsapReveal y={18} delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-[var(--color-text-muted)]">
              {skillsHero.description}
            </p>
          </GsapReveal>

          <GsapReveal y={18} delay={0.16}>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Magnetic>
                <Button size="lg" onClick={() => openConsultation("skills-hero")}>
                  {skillsHero.ctaPrimary}
                </Button>
              </Magnetic>
              <Link href="#stack-in-practice">
                <Button variant="outline" size="lg">
                  {skillsHero.ctaSecondary}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </GsapReveal>

          <GsapReveal y={20} delay={0.22}>
            <dl className="mx-auto mt-14 grid max-w-xl grid-cols-3 gap-4">
              {[
                { value: stackGroups.length, suffix: "", label: "Disciplines" },
                { value: TOTAL_TOOLS, suffix: "", label: "Tools in rotation" },
                { value: 12, suffix: "+", label: "Projects shipped" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="card-glow rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-4 text-center"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl font-semibold">
                    <GsapCounter value={stat.value} suffix={stat.suffix} />
                  </dd>
                  <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-[var(--color-text-faint)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </dl>
          </GsapReveal>
        </div>
      </div>
    </section>
  );
}

/* ── Sticky category nav ──────────────────────────────────── */

function GroupNav() {
  const [active, setActive] = useState(stackGroups[0].id);

  useEffect(() => {
    const sections = stackGroups
      .map((g) => document.getElementById(g.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // The topmost section still intersecting wins, so the pill matches
        // what the reader is looking at rather than what last scrolled by.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-[72px] z-30 border-y border-[var(--color-border)] bg-[var(--color-bg)]/95">
      <nav
        aria-label="Stack categories"
        className="mx-auto max-w-[1560px] overflow-x-auto px-6 sm:px-8 lg:px-12"
      >
        <ul className="flex min-w-max justify-center gap-2 py-3">
          {stackGroups.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                aria-current={active === g.id ? "true" : undefined}
                className={cn(
                  "block rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors",
                  active === g.id
                    ? "border-[var(--color-accent)]/50 bg-[var(--color-accent)]/10 text-[var(--color-accent)]"
                    : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-text-faint)] hover:text-[var(--color-text)]"
                )}
              >
                {g.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/* ── The stack itself ─────────────────────────────────────── */

function StackGroups() {
  return (
    <>
      {stackGroups.map((group, i) => (
        <section
          key={group.id}
          id={group.id}
          className={cn(
            "scroll-mt-32 border-b border-[var(--color-border)] py-20 lg:py-24",
            i % 2 === 1 && "bg-[var(--color-bg-soft)]"
          )}
        >
          <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-16">
              <div className="lg:sticky lg:top-40 lg:self-start">
                <GsapReveal y={14}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                    {String(i + 1).padStart(2, "0")} / {group.label}
                  </p>
                </GsapReveal>
                <GsapWords
                  text={group.title}
                  className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                />
                <GsapReveal y={16} delay={0.08}>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {group.copy}
                  </p>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                    {group.items.length} tools
                  </p>
                </GsapReveal>
              </div>

              <GsapStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="card-glow flex gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px]"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${item.color} 16%, transparent)`,
                        boxShadow: `inset 0 1px 0 var(--color-hairline), 0 6px 16px -6px color-mix(in srgb, ${item.color} 50%, transparent)`,
                      }}
                    >
                      <ToolIcon item={item} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-semibold">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {item.use}
                      </p>
                    </div>
                  </div>
                ))}
              </GsapStagger>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

/* ── Stack in practice ────────────────────────────────────── */

function InPractice() {
  return (
    <section
      id="stack-in-practice"
      className="bg-aurora-soft relative scroll-mt-32 overflow-hidden border-b border-[var(--color-border)] py-20 lg:py-24"
    >
      <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <GsapReveal y={14}>
            <Eyebrow>In practice</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="A stack only counts once it has shipped something"
            highlight="has shipped something"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <GsapReveal y={16} delay={0.08}>
            <p className="mt-4 text-[var(--color-text-muted)]">
              Three combinations that show up repeatedly, each linked to the
              build it came out of.
            </p>
          </GsapReveal>
        </div>

        <GsapStagger className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {stackInPractice.map((combo) => (
            <Link
              key={combo.caseSlug}
              href={`/projects/${combo.caseSlug}`}
              className="card-glow group flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7"
            >
              <h3 className="flex items-start justify-between gap-3 font-display text-lg font-semibold">
                {combo.title}
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-text-faint)] transition-colors group-hover:text-[var(--color-accent)]" />
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {combo.copy}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {combo.stack.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-[var(--color-border)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-[var(--color-border)] pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
                {combo.caseLabel}
              </p>
            </Link>
          ))}
        </GsapStagger>
      </div>
    </section>
  );
}

/* ── Boundaries ───────────────────────────────────────────── */

function Boundaries() {
  return (
    <section className="border-b border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <GsapReveal y={14}>
              <Eyebrow>Boundaries</Eyebrow>
            </GsapReveal>
            <GsapWords
              text="What I don't take on"
              highlight="don't take on"
              className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
            />
            <GsapReveal y={16} delay={0.08}>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Cheaper to read here than to find out three calls in. If your
                project sits in one of these, I will say so on the first call
                and point you somewhere better.
              </p>
            </GsapReveal>
          </div>

          <GsapStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {stackBoundaries.map((b) => (
              <div
                key={b.title}
                className="rounded-xl border border-dashed border-[var(--color-border)] p-6"
              >
                <div className="flex items-center gap-2.5">
                  <MinusCircle className="h-4 w-4 shrink-0 text-[var(--color-text-faint)]" />
                  <h3 className="font-display text-base font-semibold">
                    {b.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {b.copy}
                </p>
              </div>
            ))}
          </GsapStagger>
        </div>
      </div>
    </section>
  );
}

/* ── Closing CTA ──────────────────────────────────────────── */

function Cta() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <GsapReveal y={24}>
          <div className="bg-aurora-soft relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center sm:p-12">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Bring the problem, not the tech list
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-[var(--color-text-muted)]">
              The right stack falls out of the constraints. Tell me what has to
              be true when it is done and I will tell you what I would build it
              with, and what I would leave out.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Magnetic>
                <Button size="lg" onClick={() => openConsultation("skills-footer")}>
                  Book a free call
                </Button>
              </Magnetic>
              <Link href="/projects">
                <Button variant="outline" size="lg">
                  Browse the work
                </Button>
              </Link>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}

export function SkillsPageContent() {
  return (
    <>
      <Hero />
      <GroupNav />
      <StackGroups />
      <TechMarquee />
      <InPractice />
      <Boundaries />
      <Cta />
    </>
  );
}
