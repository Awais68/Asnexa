import { AskAsnexa, DemoLab } from "./DemoLab";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Demo() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="relative isolate overflow-hidden bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <SectionHeading
            id="demo-title"
            eyebrow="Interactive demo"
            title={<>Watch the Work Happen, <em className="text-accent-soft">Step by Step.</em></>}
          />
          <p className="text-lg leading-relaxed text-muted">
            Three sample flows: a voice agent that knows when to hand off, a lead routed to a CRM with a human check, and an
            answer backed by a cited source. Each one is a scripted simulation with fictional data.
          </p>
        </div>

        <div className="mt-12">
          <DemoLab />
        </div>
        <div className="mt-4">
          <AskAsnexa />
        </div>
      </div>
    </section>
  );
}
