import { hero } from "@/content/site";
import { photo } from "@/lib/photos";
import { HeroCarousel } from "@/components/HeroCarousel";
import { MotionToggle } from "@/components/MotionToggle";
import { CtaButton } from "@/components/ui/CtaButton";

const slides = [
  { key: "hero-voice", caption: "Voice agents" },
  { key: "hero-team", caption: "Delivery teams" },
  { key: "hero-code", caption: "Engineering" },
  { key: "hero-phone", caption: "Chat & messaging" },
  { key: "hero-city", caption: "Clients worldwide" },
].flatMap(({ key, caption }) => {
  const p = photo(key);
  return p ? [{ photo: p, caption }] : [];
});

/**
 * Photo-led hero. Headline and CTAs are plain server-rendered HTML; the
 * carousel only swaps decorative background images.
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
          <h1
            id="hero-title"
            className="mt-6 max-w-4xl font-display text-[2.9rem] font-medium leading-[1.02] tracking-[-0.025em] text-balance sm:text-7xl xl:text-[5.6rem]"
          >
            <span className="block">{hero.lineOne}</span>
            <span className="block italic text-lilac-2">{hero.lineTwo}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">{hero.subhead}</p>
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
          <HeroCarousel slides={slides} />
        </div>
      </div>
    </section>
  );
}
