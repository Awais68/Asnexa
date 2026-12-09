import type { ReactNode } from "react";
import { Reveal } from "@/pf/components/reveal";

export function PageHeader({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: string }) {
  return (
    <section className="bg-dot-grid relative overflow-hidden pt-32 pb-12">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-accent)]/10 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-4xl px-6 sm:px-8 text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-3 break-words font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-xl text-[var(--color-text-muted)]">{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
