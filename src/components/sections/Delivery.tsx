import { processPhases } from "@/content/pages/home";
import { Section, SectionHeader, Timeline } from "@/components/kit";

export function Delivery() {
  return (
    <Section labelledBy="delivery-h">
      <SectionHeader
        id="delivery-h"
        eyebrow="How we work"
        title="Six Phases, and an Evaluation Set Before the First Prompt"
        intro="The same six phases on every engagement. What changes is how long each takes, not whether it happens."
      />
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-start">
        <Timeline phases={processPhases} label="Delivery phases" variant="rail" />
        <aside className="lglass rounded-glass p-6 lg:sticky lg:top-28">
          <p className="font-mono text-eyebrow uppercase text-accent-soft">By design</p>
          <p className="mt-4 leading-relaxed text-muted">
            We build the evaluation set before we write the prompt. It is the only way to know whether a change made the system better, worse, or just different.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            The artefact from each phase is what makes the next one safe to start.
          </p>
        </aside>
      </div>
    </Section>
  );
}
