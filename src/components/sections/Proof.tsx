import { homeStats } from "@/content/pages/home";
import { Section, SectionHeader, StatsStrip } from "@/components/kit";

export function Proof() {
  return (
    <Section labelledBy="numbers-h" tone="raised">
      <SectionHeader
        id="numbers-h"
        eyebrow="Numbers we hold ourselves to"
        title="Targets, not track record"
        intro="Design targets and engagement intents, stated plainly because we have no delivered engagements to measure against yet."
      />
      <div className="mt-10">
        <StatsStrip stats={homeStats} columns={4} />
      </div>
    </Section>
  );
}
