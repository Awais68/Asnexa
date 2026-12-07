"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";
import {
  capabilities,
  capabilityTiers,
  type Capability,
} from "@/pf/data/capabilities";
import { SectionHeading } from "@/pf/components/section-heading";
import { RevealStagger, staggerItem } from "@/pf/components/reveal";

/**
 * The company, read top to bottom.
 *
 * Two tiers, rendered in the order `capabilities` declares and never sorted:
 * the agent work first, web and mobile after it. The ordering is the whole
 * point of the section, so it is a property of the data file rather than
 * something this component decides.
 *
 * The tiers are weighted differently on purpose. Core entries are large
 * plates with artwork, numbered 01–04; platform entries are compact rows with
 * no image. A visitor skimming sees four big things and two smaller ones,
 * which is the claim the page is making.
 */
function CoreCard({ cap, index }: { cap: Capability; index: number }) {
  const leaning = index % 2 === 0;
  return (
    <m.article
      variants={staggerItem}
      className={`group relative isolate flex flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/55 ${
        leaning ? "pf-clip-notch" : "pf-clip-notch-bl"
      }`}
    >
      <span aria-hidden="true" className="pf-wedge" />

      <div
        className={`relative aspect-16/10 overflow-hidden ${
          leaning ? "pf-clip-diag" : "pf-clip-diag-alt"
        }`}
      >
        <Image
          src={cap.image}
          alt={cap.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-transparent to-transparent"
        />
        <span className="absolute left-5 top-5 border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/85 backdrop-blur-sm">
          {cap.mode}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-7 pt-5">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs tabular-nums text-[var(--color-accent)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-xl font-semibold sm:text-2xl">{cap.name}</h3>
        </div>
        <p className="mt-3 leading-relaxed text-[var(--color-text-muted)]">{cap.summary}</p>

        <ul className="mt-5 space-y-2.5">
          {cap.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm text-[var(--color-text-muted)]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[var(--color-accent)]"
              />
              {point}
            </li>
          ))}
        </ul>

        <Link
          href={cap.href}
          className="mt-auto inline-flex w-fit items-center gap-2 pt-6 font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
        >
          How we build it
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </m.article>
  );
}

function PlatformRow({ cap }: { cap: Capability }) {
  return (
    <m.article variants={staggerItem}>
      <Link
        href={cap.href}
        className="group relative isolate flex flex-col gap-5 border border-[var(--color-border)] bg-[var(--color-surface)] p-7 transition-colors duration-300 hover:border-[var(--color-accent)]/45 sm:flex-row sm:items-start sm:gap-8"
      >
        <span aria-hidden="true" className="pf-wedge" />
        <div className="relative sm:w-[38%] sm:shrink-0">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
            {cap.mode}
          </span>
          <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-lg font-semibold sm:text-xl">
            {cap.name}
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--color-text-faint)] transition-colors group-hover:text-[var(--color-accent)]" />
          </h3>
        </div>
        <div className="relative flex-1 border-[var(--color-border)] sm:border-l sm:pl-8">
          <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">{cap.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {cap.points.map((point) => (
              <li
                key={point}
                className="border border-[var(--color-border)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)] transition-colors group-hover:border-[var(--color-accent)]/30"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </m.article>
  );
}

export function CapabilityStack() {
  return (
    <section
      id="capabilities"
      className="border-t border-[var(--color-border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow="What we do"
          title="Agents first, everything else in service of them"
          gradientWord="Agents first"
          description="AsNexa is an agent company. We embed engineers who ship autonomous systems, and we build the web and mobile products those systems run inside — in that order, deliberately."
        />

        {capabilityTiers.map((tier, tierIndex) => {
          const items = capabilities.filter((c) => c.tier === tier.id);
          if (items.length === 0) return null;

          return (
            <div key={tier.id} className={tierIndex === 0 ? "mt-16" : "mt-20"}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    {tier.label}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {tier.heading}
                  </h3>
                  <p className="mt-3 leading-relaxed text-[var(--color-text-muted)]">
                    {tier.intro}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[var(--color-text-faint)]">
                  {String(items.length).padStart(2, "0")} / {String(capabilities.length).padStart(2, "0")}
                </span>
              </div>

              <div aria-hidden="true" className="pf-diag-rule mt-7" />

              {tier.id === "core" ? (
                <RevealStagger className="mt-9 grid grid-cols-1 gap-7 lg:grid-cols-2">
                  {items.map((cap, i) => (
                    <CoreCard key={cap.name} cap={cap} index={i} />
                  ))}
                </RevealStagger>
              ) : (
                <RevealStagger className="mt-9 flex flex-col gap-5">
                  {items.map((cap) => (
                    <PlatformRow key={cap.name} cap={cap} />
                  ))}
                </RevealStagger>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
