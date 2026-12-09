"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import {
  genaiApproach,
  genaiCaseStudySlugs,
  genaiChallenges,
  genaiDifferentiators,
  genaiIndustries,
  genaiSecurity,
  genaiServices,
  genaiStack,
  genaiUseCases,
} from "@/pf/data/generative-ai";
import { caseStudies, serviceDetails } from "@/pf/data/site";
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

const service = serviceDetails.find((s) => s.slug === "generative-ai-development")!;
const genaiCases = genaiCaseStudySlugs
  .map((slug) => caseStudies.find((c) => c.slug === slug))
  .filter((c): c is NonNullable<typeof c> => Boolean(c));

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
      {children}
    </p>
  );
}

/* ── Why pilots stall ─────────────────────────────────────── */

function Challenges() {
  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <GsapParallax strength={30}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-border)]">
              <Image
                src={genaiChallenges.image}
                alt={genaiChallenges.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-bg)]/70 to-transparent" />
            </div>
          </GsapParallax>

          <div>
            <GsapReveal y={14}>
              <Eyebrow>{genaiChallenges.eyebrow}</Eyebrow>
            </GsapReveal>
            <GsapWords
              text={genaiChallenges.title}
              highlight="a different problem."
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <GsapReveal y={16} delay={0.08}>
              <p className="mt-4 text-[var(--color-text-muted)]">
                {genaiChallenges.description}
              </p>
            </GsapReveal>

            <GsapStagger className="mt-8 space-y-4">
              {genaiChallenges.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                >
                  <h3 className="font-display text-base font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
                    {item.copy}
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

/* ── Alternating numbered service blocks ──────────────────── */

function ServiceBlocks() {
  return (
    <section
      id="genai-services"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24"
    >
      <SceneBackdrop className="opacity-40" count={700} radius={5.5} shell={false} />
      <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>What I build</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="Seven ways generative AI ships into a business"
            highlight="ships into a business"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>

        <div className="mt-16 space-y-16 lg:space-y-24">
          {genaiServices.map((item, i) => {
            const flipped = i % 2 === 1;
            return (
              <div
                key={item.title}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <GsapReveal
                  y={30}
                  x={flipped ? 30 : -30}
                  className={cn(flipped && "lg:order-2")}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-soft)]/70 to-transparent" />
                  </div>
                </GsapReveal>

                <GsapReveal y={24} delay={0.06} className={cn(flipped && "lg:order-1")}>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[var(--color-text-muted)]">{item.copy}</p>
                  <ul className="mt-6 space-y-2.5">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        <span className="text-[var(--color-text-muted)]">{b}</span>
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

/* ── Mid-page CTA band ────────────────────────────────────── */

function MidCta() {
  return (
    <section className="border-t border-[var(--color-border)] py-16">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <GsapReveal y={20}>
          <div className="relative overflow-hidden rounded-2xl border border-[var(--color-accent)]/30 bg-[var(--color-surface)] px-8 py-10 sm:px-12">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--color-accent)]/12 via-transparent to-[var(--color-accent-2)]/10" />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  Not sure which use case is worth building first?
                </h2>
                <p className="mt-3 text-[var(--color-text-muted)]">
                  Bring one workflow to a 30-minute call. You leave with a
                  straight answer on whether generative AI helps it, including
                  when the answer is no.
                </p>
              </div>
              <Magnetic>
                <Button size="lg" onClick={() => openConsultation("genai-mid-cta")}>
                  Book a consultation
                </Button>
              </Magnetic>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}

/* ── Case studies ─────────────────────────────────────────── */

function CaseStudies() {
  if (genaiCases.length === 0) return null;

  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>Shipped work</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="Projects where these techniques did the work"
            highlight="did the work"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>

        <GsapStagger className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {genaiCases.map((cs) => (
            <Link
              key={cs.slug}
              href={`/projects/${cs.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-accent)]/50"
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

/* ── Use cases ────────────────────────────────────────────── */

function UseCases() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>Use cases</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="The jobs generative AI is genuinely good at"
            highlight="genuinely good at"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>

        <GsapStagger className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-3">
          {genaiUseCases.map((u, i) => (
            <div key={u.title} className="bg-[var(--color-surface)] p-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold">{u.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">{u.copy}</p>
            </div>
          ))}
        </GsapStagger>
      </div>
    </section>
  );
}

/* ── Industries ───────────────────────────────────────────── */

function Industries() {
  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <GsapReveal y={14}>
              <Eyebrow>Industries</Eyebrow>
            </GsapReveal>
            <GsapWords
              text={genaiIndustries.title}
              highlight="land first"
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <GsapReveal y={16} delay={0.08}>
              <p className="mt-4 text-[var(--color-text-muted)]">
                {genaiIndustries.copy}
              </p>
            </GsapReveal>
            <GsapReveal y={16} delay={0.14}>
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {genaiIndustries.pills.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]"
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
                src={genaiIndustries.image}
                alt={genaiIndustries.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-bl from-[var(--color-bg)]/70 to-transparent" />
            </div>
          </GsapParallax>
        </div>
      </div>
    </section>
  );
}

/* ── Stack ────────────────────────────────────────────────── */

function Stack() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <GsapParallax strength={26}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-border)]">
              <Image
                src={genaiStack.image}
                alt={genaiStack.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-soft)]/80 to-transparent" />
            </div>
          </GsapParallax>

          <div>
            <GsapReveal y={14}>
              <Eyebrow>Tech stack</Eyebrow>
            </GsapReveal>
            <GsapWords
              text={genaiStack.title}
              highlight="behind it"
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <GsapReveal y={16} delay={0.08}>
              <p className="mt-4 text-[var(--color-text-muted)]">{genaiStack.copy}</p>
            </GsapReveal>

            <GsapStagger className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {genaiStack.groups.map((g) => (
                <div
                  key={g.label}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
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

/* ── Approach ─────────────────────────────────────────────── */

function Approach() {
  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>How it runs</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="Six steps from workflow to something you own"
            highlight="something you own"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>

        <GsapStagger className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {genaiApproach.map((step, i) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 font-mono text-xs text-[var(--color-accent)]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">{step.copy}</p>
            </div>
          ))}
        </GsapStagger>
      </div>
    </section>
  );
}

/* ── Differentiators + security ───────────────────────────── */

function WhyMe() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>How I work</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="Four commitments that keep this from becoming another pilot"
            highlight="another pilot"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>

        <GsapStagger className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {genaiDifferentiators.map((d) => (
            <div
              key={d.title}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
            >
              <h3 className="font-display text-lg font-semibold">{d.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">{d.copy}</p>
            </div>
          ))}
        </GsapStagger>

        {/* Security */}
        <GsapReveal y={24}>
          <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)]">
            <div className="p-8 sm:p-10">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[var(--color-accent)]" />
                <h3 className="font-display text-xl font-semibold">
                  {genaiSecurity.title}
                </h3>
              </div>
              <p className="mt-3 text-[var(--color-text-muted)]">{genaiSecurity.copy}</p>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {genaiSecurity.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    <span className="text-[var(--color-text-muted)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative min-h-56 border-t border-[var(--color-border)] lg:border-l lg:border-t-0">
              <Image
                src={genaiSecurity.image}
                alt={genaiSecurity.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-surface)] via-transparent to-transparent" />
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}

/* ── Pricing ──────────────────────────────────────────────── */

function Pricing() {
  return (
    <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={14}>
            <Eyebrow>Engagements</Eyebrow>
          </GsapReveal>
          <GsapWords
            text="Three ways to start"
            highlight="to start"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>

        <GsapStagger className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {service.pricing.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "flex flex-col rounded-2xl border bg-[var(--color-surface)] p-7",
                tier.popular
                  ? "border-[var(--color-accent)]/50"
                  : "border-[var(--color-border)]"
              )}
            >
              {tier.popular && (
                <span className="mb-4 self-start rounded-full bg-[var(--color-accent)]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)]">
                  Most common
                </span>
              )}
              <h3 className="font-display text-lg font-semibold">{tier.name}</h3>
              <p className="mt-3 flex items-baseline gap-1.5">
                <span className="font-display text-3xl font-semibold">{tier.price}</span>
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
                onClick={() => openConsultation(`genai-pricing-${tier.name}`)}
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

/* ── FAQ + closing CTA ────────────────────────────────────── */

function FaqAndCta() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <GsapReveal y={14}>
          <Eyebrow>FAQ</Eyebrow>
        </GsapReveal>
        <GsapWords
          text="Questions I get asked first"
          highlight="asked first"
          className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
        />

        <GsapReveal y={20} delay={0.08}>
          <Accordion type="single" collapsible className="mt-10">
            {service.faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </GsapReveal>

        <GsapReveal y={24} delay={0.1}>
          <div className="mt-16 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center sm:p-12">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Bring the workflow. I&apos;ll tell you if it&apos;s worth building.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-[var(--color-text-muted)]">
              A short call, a written scope, and a straight answer on cost:
              before anyone commits to a build.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Magnetic>
                <Button size="lg" onClick={() => openConsultation("genai-footer")}>
                  Book a consultation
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

export function GenerativeAIPageContent() {
  return (
    <>
      <Challenges />
      <ServiceBlocks />
      <MidCta />
      <CaseStudies />
      <UseCases />
      <Industries />
      <Stack />
      <Approach />
      <WhyMe />
      <Pricing />
      <FaqAndCta />
    </>
  );
}
