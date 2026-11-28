import { AskAsnexa, DemoLab } from "./DemoLab";
import { Sweep } from "@/components/ui/Sweep";

export function Demo() {
  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="on-dark relative isolate overflow-hidden bg-plum py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_85%_0%,rgba(122,92,255,0.35),transparent_70%),radial-gradient(40%_40%_at_0%_100%,rgba(70,120,255,0.22),transparent_70%)]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-lilac-2">Interactive demo</p>
            <h2
              id="demo-title"
              className="mt-3 font-display text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.025em] text-balance sm:text-6xl"
            >
              Watch the work happen, <Sweep dark>step by step.</Sweep>
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/80">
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
