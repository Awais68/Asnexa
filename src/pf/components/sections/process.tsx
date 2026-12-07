import { process } from "@/pf/data/site";
import { SectionHeading } from "@/pf/components/section-heading";
import { Reveal } from "@/pf/components/reveal";

export function Process() {
  return (
    <section id="process" className="border-y border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="How we work together"
          title="From Spec to Shipped"
          gradientWord="Shipped"
          description="The same four steps for every engagement, so you always know what's next."
          align="center"
        />

        <div className="relative mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.1} className="relative">
              <div className="flex h-full flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all duration-300 hover:border-blue-500 hover:shadow-[0_4px_24px_-4px_rgba(59,130,246,0.35)]">
                <span className="font-mono text-sm text-[var(--color-accent)]">{item.step}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--color-text-muted)]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
