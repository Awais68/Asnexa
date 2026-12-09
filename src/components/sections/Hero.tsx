import { hero } from "@/content/site";
import { HeroStage } from "@/components/HeroStage";
import { MotionToggle } from "@/components/MotionToggle";
import { CtaButton } from "@/components/ui/CtaButton";

/**
 * Photo-led hero. The eyebrow and the CTAs are plain server-rendered HTML and
 * hold still; the headline, subhead and background photo belong to the active
 * slide and change together (see HeroStage).
 */
export function Hero() {
  // Full-bleed hero. The bar floats transparently over the top of it (the
  // section is pulled up under the sticky nav with a negative margin), and the
  // photo runs edge to edge; only the copy column is held to the site's 1500px
  // measure so it lines up with every section below.
  return (
    <section aria-labelledby="hero-title" className="relative -mt-20 pb-6">
      <div className="on-dark relative isolate overflow-hidden text-white">
        <div className="mx-auto flex min-h-[46rem] max-w-[1500px] flex-col justify-start px-6 pb-10 pt-28 sm:min-h-[50rem] sm:px-12 sm:pt-32 lg:min-h-[54rem] lg:justify-center lg:px-16 lg:pb-12 lg:pt-40">
          <p className="hero-eyebrow inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1.5 self-start rounded-full py-1.5 pl-2 pr-2 text-white sm:pr-4 backdrop-blur-md">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.2em]">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="hero-eyebrow-ping absolute inset-0 rounded-full bg-lilac-2" />
                <span className="relative size-2 rounded-full bg-lilac-2" />
              </span>
              {hero.eyebrow}
            </span>
            {hero.eyebrowTags.map((tag) => (
              <span
                key={tag}
                className="hidden items-center gap-3 text-[0.8rem] font-medium tracking-wide text-white/85 sm:inline-flex"
              >
                <span className="size-1 rounded-full bg-white/40" aria-hidden="true" />
                {tag}
              </span>
            ))}
          </p>
          <HeroStage slides={hero.slides}>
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
