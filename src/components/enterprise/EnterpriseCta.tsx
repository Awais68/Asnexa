import { CtaButton } from "@/components/ui/CtaButton";

export function EnterpriseCta() {
  return (
    <section aria-labelledby="ent-cta" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        data-parallax="-18"
        className="absolute -left-16 top-6 -z-10 size-72 bg-accent-2/30 [clip-path:polygon(0_20%,62%_0,100%_55%,40%_100%,0_78%)]"
      />
      <div
        aria-hidden="true"
        data-parallax="14"
        className="absolute -right-12 bottom-0 -z-10 size-80 bg-accent-2/25 [clip-path:polygon(30%_0,100%_18%,100%_100%,0_100%,8%_42%)]"
      />
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div data-reveal data-glass className="lglass rounded-[2rem] px-6 py-12 text-center sm:px-12">
          <h2 id="ent-cta" className="font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-balance sm:text-5xl">
            Ready to build AI that works <em className="text-accent-soft">in production</em>?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Tell us the workflow and the outcome you need. We will map where AI returns the most and what it takes to run it
            safely.
          </p>
          <div className="mt-9 flex justify-center">
            <CtaButton href="/#start" tone="light">
              Book an enterprise AI assessment
            </CtaButton>
          </div>
          <p className="mt-4 text-sm text-faint">One call. No pitch deck. A clear picture of what is possible.</p>
        </div>
      </div>
    </section>
  );
}
