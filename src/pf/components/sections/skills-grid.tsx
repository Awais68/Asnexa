"use client";

import { skillsDetailed } from "@/pf/data/site";
import { SectionHeading } from "@/pf/components/section-heading";
import { RevealStagger, staggerItem } from "@/pf/components/reveal";
import { DynamicIcon } from "@/pf/lib/icons";
import { m } from "framer-motion";

export function SkillsGrid() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-10">
        <SectionHeading
          align="center"
          eyebrow="Expertise"
          title="Skills & technologies"
          description="The toolkit behind the projects on this site: frontend, backend, and AI agent infrastructure."
        />

        <RevealStagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillsDetailed.map((skill) => (
            <m.div
              key={skill.name}
              variants={staggerItem}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent)]/10">
                <DynamicIcon name={skill.icon} className="h-5 w-5 text-[var(--color-accent)]" />
              </div>
              <h3 className="font-display text-base font-semibold text-[var(--color-accent)]">
                {skill.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {skill.description}
              </p>
            </m.div>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
