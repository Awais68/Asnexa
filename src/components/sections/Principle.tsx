import { principle } from "@/content/pages/home";
import { photo } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import { ClipReveal } from "@/components/ClipReveal";
import { GlassCard, Section, SectionHeader } from "@/components/kit";
import { icon } from "@/components/kit/icons";

export function Principle() {
  const figure = photo(principle.figure.photoKey);
  return (
    <Section id="how-we-think" labelledBy="principle-h" tone="raised">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <SectionHeader
            id="principle-h"
            eyebrow={principle.eyebrow}
            title={
              <>
                {principle.title} <em className="accent-text not-italic">{principle.accent}</em>
              </>
            }
          />
          <div className="mt-6 space-y-4">
            {principle.body.map((p) => (
              <p key={p.slice(0, 32)} className="leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
        </div>
        <ul data-stagger className="grid gap-4 self-start sm:grid-cols-1">
          {principle.pillars.map((p) => {
            const Ico = icon(p.icon);
            return (
              <GlassCard key={p.title} as="li" data-stagger-item material="thin" className="flex gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border border-line-strong bg-raise text-accent">
                  <Ico aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium text-text">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </GlassCard>
            );
          })}
        </ul>
      </div>

      {figure && (
        <figure className="mt-14">
          <ClipReveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-line sm:aspect-[16/7]">
            <Photo photo={figure} sizes="(min-width: 1024px) 1200px, 100vw" alt={principle.figure.alt} />
          </ClipReveal>
        </figure>
      )}
    </Section>
  );
}
