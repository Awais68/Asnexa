import { RoiCalculator } from "@/components/RoiCalculator";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Roi() {
  return (
    <section id="roi" aria-labelledby="roi-title" className="line-grid relative bg-warm py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="roi-title"
          eyebrow="ROI calculator"
          title="Is it worth automating? Run your own numbers."
          intro="Move the sliders to match your team. The estimate updates as you go, and nothing leaves your browser."
        />
        <div className="mt-12">
          <RoiCalculator />
        </div>
      </div>
    </section>
  );
}
