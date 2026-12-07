import { platformLogos } from "@/content/pages/home";
import { LogoStrip, Section, SectionHeader } from "@/components/kit";

export function Systems() {
  return (
    <Section labelledBy="systems-h" tight>
      <SectionHeader
        id="systems-h"
        eyebrow="Integrations"
        title="The systems your work already lives in"
        align="center"
      />
      <div className="mt-10">
        <LogoStrip items={platformLogos} label="Platforms we integrate with and deploy onto" columns={6} />
      </div>
      <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-faint">
        Platforms we integrate with and deploy onto. These are the tools we build against - not customers, partners or endorsements.
      </p>
    </Section>
  );
}
