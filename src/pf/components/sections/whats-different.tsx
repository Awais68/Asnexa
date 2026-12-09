"use client";

import { m } from "framer-motion";
import { whatsDifferent } from "@/pf/data/site";
import { SectionHeading } from "@/pf/components/section-heading";
import { RevealStagger, staggerItem } from "@/pf/components/reveal";

export function WhatsDifferent() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Why work with us"
          title="What's Different"
          gradientWord="Different"
          description="How a spec-driven, AI-first approach changes what you get out of an engagement."
          align="center"
        />

        <RevealStagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {whatsDifferent.map((item) => (
            <m.div
              key={item.title}
              variants={staggerItem}
              className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/50 hover:shadow-[0_0_0_1px_var(--color-accent),0_12px_24px_-8px_rgba(124,108,255,0.15)]"
            >
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {item.description}
              </p>
            </m.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
