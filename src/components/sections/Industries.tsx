import { IndustryFan } from "@/components/IndustryFan";
import { IndustryGrid } from "@/components/IndustryGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="relative overflow-hidden bg-bg py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries"
          title="One clear use case per industry."
          intro="Starting points we can scope with you. These describe what a system could do, not results from past clients."
          align="center"
        />

        <div className="mt-14">
          <IndustryFan />
        </div>

        <div className="mt-24">
          <div className="flex flex-col justify-between gap-3 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-accent-soft">Every sector we cover</p>
              {/* A prompt over the grid, not a section of its own: styled
                  like a heading but kept out of the outline. */}
              <p className="mt-2 font-display text-3xl font-medium tracking-tight text-text sm:text-4xl">
                Pick yours and step inside.
              </p>
            </div>
            <p className="max-w-sm text-sm text-muted">
              Tiles marked <span className="font-mono text-[0.7rem] uppercase tracking-wider">Proposed</span> are verticals
              we&apos;re exploring and haven&apos;t confirmed yet.
            </p>
          </div>
          <IndustryGrid />
        </div>
      </div>
    </section>
  );
}
