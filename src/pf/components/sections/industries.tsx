import { industries } from "@/pf/data/site";
import { Reveal } from "@/pf/components/reveal";
import { Badge } from "@/pf/components/ui/badge";

export function Industries() {
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <Reveal>
          <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
            Industries shipped for
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-6 flex flex-wrap justify-center gap-3">
          {industries.map((industry) => (
            <Badge key={industry} variant="outline" className="px-4 py-2 text-xs normal-case">
              {industry}
            </Badge>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
