"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { ArrowLeft, Check, CheckCircle2 } from "lucide-react";
import type { ServiceDetail } from "@/pf/data/site";
import { DynamicIcon } from "@/pf/lib/icons";
import { accentVars, type AccentKey } from "@/pf/lib/accents";
import { Button } from "@/pf/components/ui/button";
import { Reveal, RevealStagger, staggerItem } from "@/pf/components/reveal";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/pf/components/ui/accordion";
import { CtaBand } from "@/pf/components/cta-band";
import { cn } from "@/pf/lib/utils";

export function ServiceDetailTemplate({ service }: { service: ServiceDetail }) {
  const style = accentVars(service.accent as AccentKey);

  return (
    <div style={style}>
      {/* Back link */}
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-10 pt-28">
        <Link
          href="/services"
          className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)] transition-colors hover:text-[var(--svc)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Services
        </Link>
      </div>

      {/* Header */}
      <section className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-10 pt-10 pb-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Reveal>
              <h1 className="break-words font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                {service.title}
              </h1>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-3 font-mono text-sm uppercase tracking-wider text-[var(--svc)]">
                {service.subtitle}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl leading-relaxed text-[var(--color-text-muted)]">
                {service.description}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="border-transparent bg-[var(--svc)] text-[var(--color-on-accent)] hover:opacity-90"
                  >
                    Get Started
                  </Button>
                </Link>
                <a href="#pricing">
                  <Button variant="outline" size="lg">
                    View Pricing
                  </Button>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Icon tile with glow */}
          <m.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex aspect-square w-full max-w-[220px] items-center justify-center lg:mx-0 lg:ml-auto"
          >
            <div
              className="absolute inset-0 rounded-3xl blur-2xl"
              style={{ background: "var(--svc-ring)" }}
            />
            <div
              className="relative flex h-full w-full items-center justify-center rounded-3xl border bg-[var(--color-surface)]"
              style={{ borderColor: "var(--svc-ring)" }}
            >
              <DynamicIcon
                name={service.icon}
                className="h-12 w-12"
                style={{ color: "var(--svc)" }}
              />
            </div>
          </m.div>
        </div>
      </section>

      {/* What's Included */}
      <section className="border-t border-[var(--color-border)] py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-semibold tracking-tight">
              What&apos;s Included
            </h2>
          </Reveal>
          <RevealStagger className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {service.included.map((item) => (
              <m.div
                key={item}
                variants={staggerItem}
                className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--svc)" }}
                />
                <span className="text-sm text-[var(--color-text)]">{item}</span>
              </m.div>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Tech Stack & Tools */}
      <section className="border-t border-[var(--color-border)] py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-semibold tracking-tight">
              Tech Stack &amp; Tools
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {service.tech.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2 font-mono text-sm text-[var(--color-text-muted)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-[var(--color-border)] py-20">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-semibold tracking-tight">
              How It Works
            </h2>
          </Reveal>
          <div className="mt-14 space-y-0">
            {service.howItWorks.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <div className="relative flex gap-5 pb-10 last:pb-0">
                  {/* connector line */}
                  {i < service.howItWorks.length - 1 && (
                    <span
                      className="absolute left-5 top-12 h-[calc(100%-2.5rem)] w-px"
                      style={{ background: "var(--svc-ring)" }}
                    />
                  )}
                  <div
                    className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-semibold text-[var(--color-on-accent)]"
                    style={{ background: "var(--svc)" }}
                  >
                    {i + 1}
                  </div>
                  <div className="pt-1.5">
                    <h3 className="font-display text-lg font-semibold">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="scroll-mt-24 border-t border-[var(--color-border)] py-20"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-10">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-semibold tracking-tight">
              Pricing
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mx-auto mt-4 max-w-xl text-center text-[var(--color-text-muted)]">
              Transparent pricing tailored to your needs. Book my free
              consultation for a custom quote.
            </p>
          </Reveal>

          <div
            className={cn(
              "mt-14 grid grid-cols-1 gap-6",
              service.pricing.length === 4
                ? "sm:grid-cols-2 lg:grid-cols-4"
                : "sm:grid-cols-2 lg:grid-cols-3"
            )}
          >
            {service.pricing.map((tier, i) => (
              <Reveal key={tier.name} delay={i * 0.08}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl border bg-[var(--color-surface)] p-6",
                    tier.popular
                      ? "border-[var(--svc)]"
                      : "border-[var(--color-border)]"
                  )}
                  style={
                    tier.popular
                      ? { boxShadow: "0 0 0 1px var(--svc), 0 0 32px -8px var(--svc-ring)" }
                      : undefined
                  }
                >
                  {tier.popular && (
                    <span
                      className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-on-accent)]"
                      style={{ background: "var(--svc)" }}
                    >
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-display text-lg font-semibold">
                    {tier.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-3xl font-semibold">
                      {tier.price}
                    </span>
                    <span className="font-mono text-xs text-[var(--color-text-faint)]">
                      {tier.unit}
                    </span>
                  </div>
                  <ul className="mt-6 flex-1 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-[var(--color-text-muted)]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: "var(--svc)" }}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="mt-6">
                    <Button
                      size="default"
                      variant={tier.popular ? "primary" : "outline"}
                      className={cn(
                        "w-full",
                        tier.popular &&
                          "border-transparent bg-[var(--svc)] text-[var(--color-on-accent)] hover:opacity-90"
                      )}
                    >
                      Get Started
                    </Button>
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[var(--color-border)] py-20">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-semibold tracking-tight">
              Questions
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <Accordion type="single" collapsible className="w-full">
              {service.faqs.map((faq, i) => (
                <AccordionItem key={faq.q} value={`item-${i}`}>
                  <AccordionTrigger>{faq.q}</AccordionTrigger>
                  <AccordionContent>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
