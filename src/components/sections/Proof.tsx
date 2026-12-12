import { homeStats } from "@/content/pages/home";
import { Section, SectionHeader, StatsStrip } from "@/components/kit";

export function Proof() {
  return (
    <Section labelledBy="numbers-h" tone="raised">
      <SectionHeader
        id="numbers-h"
        eyebrow="Numbers we hold ourselves to"
        title="Targets, Not Track Record"
        intro="Design targets we hold ourselves to on every engagement."
      />
      <div className="mt-10">
        <StatsStrip stats={homeStats} columns={4} />
      </div>
    </Section>
  );
}
