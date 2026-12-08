import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { FinanceImage as MediaImage } from "@/components/finance/FinanceImage";
import {
  marketingBenefits,
  marketingCta,
  marketingIntro,
  marketingSegments,
  marketingSolutions,
  marketingStakeholders,
} from "@/content/pages/marketing";
import { m } from "./shapes";

/* Server components. Motion comes from the page's MotionProvider through data
   attributes (data-reveal, data-stagger, data-parallax, data-float,
   data-glass, data-magnetic), so the HTML is complete without JavaScript. */

function Highlight({ title, highlight, className }: { title: string; highlight: string; className: string }) {
  const [before, after] = title.split(highlight);
  return (
    <>
      {before}
      <span className={className}>{highlight}</span>
      {after}
    </>
  );
}

export function MarketingIntro() {
  return (
    <section aria-labelledby="mkt-intro" className={`relative bg-surface py-24 sm:py-32 ${m.wave}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <SectionHeader
            id="mkt-intro"
            eyebrow={marketingIntro.eyebrow}
            title={<Highlight title={marketingIntro.title} highlight={marketingIntro.highlight} className="text-accent-2" />}
          />
          <div data-reveal data-reveal-delay="0.1" className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {marketingIntro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <Link
            data-reveal
            data-reveal-delay="0.2"
            href="/#start"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-2 px-6 font-semibold text-on-accent shadow-[var(--shadow-accent)] transition-transform hover:-translate-y-0.5"
          >
            Book a free tech consultation <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        {/* Hexagon frame with an offset glass hex behind it. */}
        <div data-reveal className="relative mx-auto w-full max-w-lg">
          <div aria-hidden="true" data-float className={`absolute inset-0 translate-x-5 translate-y-5 bg-[#ff5fa2]/30 ${m.hex}`} />
          <div aria-hidden="true" className={`absolute -inset-2 bg-accent-2/25 ${m.hex}`} />
          <div className={`relative aspect-[8/7] overflow-hidden ${m.hex}`}>
            <div data-parallax="-8" className="absolute inset-[-8%]">
              <MediaImage media={marketingIntro.media} sizes="(min-width:1024px) 40vw, 100vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Bento grid: two wide feature cards, then image-topped cards. */
export function MarketingSolutions() {
  return (
    <section id="solutions" aria-labelledby="mkt-solutions" className="scroll-mt-24 bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader
          id="mkt-solutions"
          eyebrow={marketingSolutions.eyebrow}
          title={<Highlight title={marketingSolutions.title} highlight={marketingSolutions.highlight} className="text-accent-2" />}
          intro={marketingSolutions.lead}
        />
        <ol data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {marketingSolutions.items.map((it, i) => {
            const wide = i < 2;
            return (
              <li
                key={it.title}
                data-stagger-item
                data-glass
                className={`lglass glass-distort group relative flex flex-col overflow-hidden rounded-glass ${wide ? "lg:col-span-3" : "lg:col-span-2"} ${i === 9 ? "sm:col-span-2 lg:col-span-2" : ""}`}
              >
                <div className={`relative overflow-hidden ${wide ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
                  <MediaImage
                    media={it.media}
                    sizes={wide ? "(min-width:1024px) 45vw, (min-width:640px) 50vw, 100vw" : "(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"}
                    className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.07]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                  <span className="lglass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-xs text-white">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-xl font-medium text-text">{it.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{it.body}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 inline-flex size-10 -translate-y-2 items-center justify-center rounded-full bg-white/90 text-[#0b0820] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:rotate-[-45deg] group-hover:opacity-100"
                >
                  <ArrowRight className="size-4" />
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Technique 3: the frame is the inverted shape (rectangle minus a speech
    bubble), so the photo shows only through the bubble and the copy sits in it. */
export function MarketingMidCta() {
  const c = marketingCta.mid;
  return (
    <section aria-labelledby="mkt-mid-cta" className="theme-dark relative isolate overflow-hidden bg-[#0b0820] text-text">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-parallax="-6" className="absolute inset-[-10%]">
            <MediaImage media={c.media} sizes="100vw" />
          </div>
          <div className="absolute inset-0 bg-[#0b0820]/72" />
        </div>
        <div aria-hidden="true" className={m.bubbleFrame} />
        <svg aria-hidden="true" className={m.bubbleEdge} viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon
            points="5,10 62,10 62,76 24,76 13,92 15,76 5,76"
            fill="none"
            stroke="#ff5fa2"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="relative grid min-h-[32rem] items-center gap-8 px-10 pt-20 pb-28 sm:px-16 md:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] md:px-[8%]">
          <div data-reveal className="max-w-xl">
            <p className="lglass inline-flex rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#ff9cc6]">{c.eyebrow}</p>
            <h2 id="mkt-mid-cta" className="mt-5 font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-5 leading-relaxed text-muted">{c.body}</p>
          </div>
          <div data-reveal data-reveal-delay="0.15" className="md:justify-self-end">
            <Link
              href="/#start"
              data-magnetic
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[#ff5fa2] px-7 font-semibold text-[#2a0716] transition-transform hover:-translate-y-0.5"
            >
              Get in touch <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MarketingStakeholders() {
  return (
    <section aria-labelledby="mkt-who" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="mkt-who" eyebrow={marketingStakeholders.eyebrow} title={marketingStakeholders.title} />
        <ul data-stagger className="mt-16 grid gap-6 md:grid-cols-3">
          {marketingStakeholders.items.map((it, i) => (
            <li key={it.title} data-stagger-item className={`group relative aspect-[4/5] overflow-hidden ${m.notch} ${i === 1 ? "md:translate-y-10" : ""}`}>
              <MediaImage
                media={it.media}
                sizes="(min-width:768px) 30vw, 100vw"
                className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
              />
              <div className="theme-dark absolute inset-x-3 bottom-3 translate-y-[calc(100%-5.25rem)] rounded-[1.25rem] border border-white/15 bg-[#0b0820]/75 p-5 text-text backdrop-blur-xl transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-y-0 group-focus-within:translate-y-0 max-md:translate-y-0">
                <h3 className="font-display text-xl font-medium">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MarketingBenefits() {
  return (
    <section aria-labelledby="mkt-benefits" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="mkt-benefits" eyebrow={marketingBenefits.eyebrow} title={marketingBenefits.title} />
        <ul data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {marketingBenefits.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              data-glass
              className="lglass glass-distort group relative overflow-hidden rounded-glass p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5"
            >
              <span aria-hidden="true" className="absolute -right-8 -top-8 size-28 rounded-full bg-[#ff5fa2]/10 transition-transform duration-700 group-hover:scale-[2.2]" />
              <span className="relative font-display text-4xl font-medium text-accent-2">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="relative mt-5 font-display text-xl font-medium text-text">{it.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MarketingSegments() {
  return (
    <section aria-labelledby="mkt-segments" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="mkt-segments" eyebrow={marketingSegments.eyebrow} title={marketingSegments.title} />
        <ol data-stagger className="mt-12 border-t border-border">
          {marketingSegments.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              className="group grid gap-3 border-b border-border py-8 transition-colors hover:bg-raise sm:grid-cols-[4rem_minmax(0,0.7fr)_minmax(0,1.3fr)_auto] sm:items-center sm:gap-6 sm:px-4"
            >
              <span className="font-mono text-xs text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-2xl font-medium text-text">{it.title}</h3>
              <p className="leading-relaxed text-muted">{it.body}</p>
              <span
                aria-hidden="true"
                className="hidden size-11 items-center justify-center rounded-full border border-border text-text transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-[#ff5fa2] group-hover:bg-[#ff5fa2] group-hover:text-[#2a0716] sm:inline-flex"
              >
                <ArrowRight className="size-4" />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Technique 4: two floats with polygon shape-outside pinch the statement into
    an hourglass in the middle, like shape-inside. Plain centred text below md. */
export function MarketingFinalCta() {
  const c = marketingCta.final;
  return (
    <section aria-labelledby="mkt-final" className="theme-dark relative isolate overflow-hidden bg-[#0b0820] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-30">
        <MediaImage media={c.media} sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0b0820]/80" />
      <div className="mx-auto max-w-5xl px-5 sm:px-10">
        <div data-reveal className={m.inside}>
          <span aria-hidden="true" className={m.insideLeft} />
          <span aria-hidden="true" className={m.insideRight} />
          <h2 id="mkt-final" className="pt-6 font-display text-3xl font-medium leading-[1.12] text-balance sm:text-4xl">
            {c.title}
          </h2>
          <p className="mt-4 text-muted">{c.body}</p>
        </div>
        <div data-reveal data-reveal-delay="0.15" className="clear-both mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/#start"
            data-magnetic
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-[#0b0820] transition-transform hover:-translate-y-0.5"
          >
            Get your project started <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/#industries" className="lglass inline-flex min-h-13 items-center gap-2 rounded-full px-7 font-semibold text-text">
            <Check aria-hidden="true" className="size-4 text-[#ff5fa2]" /> Other industries
          </Link>
        </div>
      </div>
    </section>
  );
}
