import { AskAsnexa, DemoLab } from "./DemoLab";
import { Section } from "@/components/kit/Section";
import { SectionHeader } from "@/components/kit/SectionHeader";

/**
 * Interactive demo section. Carried over from the phase-one homepage and
 * refactored onto the kit and the colour tokens — the flows and the scripted
 * steps are unchanged, only the surface they sit on is.
 *
 * Every step is labelled a simulation with sample data, in the panel itself
 * and not only here, because the panel is what gets screenshotted.
 */
export function Demo() {
  return (
    <Section id="demo" labelledBy="demo-title" tone="raised">
      <SectionHeader
        id="demo-title"
        eyebrow="Interactive demo"
        title="Watch the work happen, step by step."
        intro="Three sample flows: a voice agent that knows when to hand off, a lead routed to a CRM with a human check, and an answer backed by a cited source. Each one is a scripted simulation with fictional data."
      />
      <div className="mt-12">
        <DemoLab />
      </div>
      <div className="mt-4">
        <AskAsnexa />
      </div>
    </Section>
  );
}
