import { RoiCalculator } from "@/components/RoiCalculator";
import { Section } from "@/components/kit/Section";
import { SectionHeader } from "@/components/kit/SectionHeader";

/**
 * ROI calculator section. Carried over from the phase-one homepage and
 * refactored onto the kit and the colour tokens, so it renders correctly in
 * both themes rather than living on a second, light-only route.
 */
export function Roi() {
  return (
    <Section id="roi" labelledBy="roi-title" tone="raised">
      <SectionHeader
        id="roi-title"
        eyebrow="ROI calculator"
        title="Is it worth automating? Run your own numbers."
        intro="Move the sliders to match your team. The estimate updates as you go, and nothing leaves your browser."
      />
      <div className="mt-12">
        <RoiCalculator />
      </div>
    </Section>
  );
}
