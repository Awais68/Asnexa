import { hero } from "@/content/site";
import { photo } from "@/lib/photos";
import { HeroStage } from "@/components/HeroStage";
import { MotionToggle } from "@/components/MotionToggle";
import { CtaButton } from "@/components/ui/CtaButton";

/**
 * A slide only exists if its photo is in the manifest — a missing key drops
 * that slide rather than rendering a hole, and slide one (the agentic AI
 * claim) is the first key in content/site.ts, so it stays the LCP image.
 */
const slides = hero.slides.flatMap((s) => {
  const p = photo(s.key);
  return p ? [{ ...s, photo: p }] : [];
});

/**
 * Photo-led hero. The eyebrow and the CTAs are plain server-rendered HTML and
 * hold still; the headline, subhead and background photo belong to the active
 * slide and change together (see HeroStage).
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="px-3 pb-6 pt-2 sm:px-5">
      <div className="on-dark relative isolate mx-auto max-w-[1500px] overflow-hidden rounded-[2rem] text-white">
        <div className="relative px-6 pb-8 pt-16 sm:px-12 sm:pt-24 lg:px-16 lg:pb-10 lg:pt-32">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[0.8rem] font-semibold tracking-wide text-white/90 backdrop-blur">
            <span className="size-1.5 rounded-full bg-lilac" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <HeroStage slides={slides}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaButton tone="light" href={hero.primaryCta.href}>
                {hero.primaryCta.label}
              </CtaButton>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/30 px-7 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                {hero.secondaryCta.label}
              </a>
              <MotionToggle tone="dark" />
            </div>
          </HeroStage>
        </div>
      </div>
    </section>
  );
}
