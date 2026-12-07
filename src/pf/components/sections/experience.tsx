"use client";

import { useRef } from "react";
import { m, useScroll } from "framer-motion";
import { experience } from "@/pf/data/site";
import { SectionHeading } from "@/pf/components/section-heading";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.6", "end 0.45"],
  });

  return (
    <section
      id="experience"
      className="border-y border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="My journey" title="Job experience" />

        <div ref={listRef} className="relative mt-14">
          <div className="absolute left-8 top-0 h-full w-px bg-[var(--color-border)]" />
          <m.div
            className="absolute left-8 top-0 h-full w-px origin-top bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-accent-2)] to-[var(--color-accent)]"
            style={{ scaleY: scrollYProgress }}
          />

          <div className="space-y-12">
            {experience.map((item, i) => (
              <m.article
                key={item.role}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.6, ease: EASE }}
                className="relative pl-16"
              >
                <span className="absolute left-[26px] top-1.5 flex h-3 w-3 items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-[var(--color-border)]" />
                  <m.span
                    className="absolute inset-0 rounded-full bg-[var(--color-accent)] shadow-[0_0_12px_var(--color-accent)]"
                    initial={{ opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, margin: "-120px" }}
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                </span>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold">{item.role}</h3>
                    <p className="mt-0.5 text-sm text-[var(--color-text-faint)]">{item.company}</p>
                    <p className="mt-3 text-justify text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {item.description}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-xs uppercase tracking-wider ${
                      i === 0
                        ? "text-[var(--color-accent)]"
                        : "text-[var(--color-text-faint)]"
                    }`}
                  >
                    {item.period}
                  </span>
                </div>
              </m.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
