import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { photo } from "@/lib/photos";
import {
  financeBenefits,
  financeClients,
  financeCta,
  financeIntro,
  financeSegments,
  financeSolutions,
  type FinanceMedia,
} from "@/content/pages/finance";
import { FinanceImage } from "./FinanceImage";
import { s } from "./shapes";

/* Server components. Motion comes from the page's MotionProvider through
   data attributes (data-reveal, data-stagger, data-parallax, data-float), so
   the HTML is complete and visible without JavaScript. */

export function FinanceIntro() {
  const [before, after] = financeIntro.title.split(financeIntro.highlight);
  return (
    <section aria-labelledby="fin-intro" className={`relative bg-bg-deep py-24 sm:py-32 ${s.seamTop}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-2">
        <div>
          <SectionHeader
            id="fin-intro"
            eyebrow={financeIntro.eyebrow}
            title={
              <>
                {before}
                <span className="text-accent-2">{financeIntro.highlight}</span>
                {after}
              </>
            }
          />
          <div data-reveal data-reveal-delay="0.1" className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {financeIntro.paragraphs.map((p) => (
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

        <div data-reveal className="relative">
          <div aria-hidden="true" data-float className={`absolute -inset-3 bg-accent-2/25 ${s.angleFrame}`} />
          <div className={`relative aspect-[5/4] overflow-hidden ${s.angleFrame}`}>
            <div data-parallax="-8" className="absolute inset-[-8%]">
              <FinanceImage media={financeIntro.media} sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinanceSolutions() {
  return (
    <section id="solutions" aria-labelledby="fin-solutions" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="fin-solutions" eyebrow={financeSolutions.eyebrow} title={financeSolutions.title} intro={financeSolutions.lead} align="center" />
        <ol data-stagger className="mt-16 grid gap-5 md:grid-cols-2">
          {financeSolutions.items.map((it, i) => {
            const flip = i % 2 === 1;
            return (
              <li
                key={it.title}
                data-stagger-item
                data-glass
                className={`lglass glass-distort group grid overflow-hidden rounded-glass sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] ${s.notch}`}
              >
                <div className={`relative min-h-52 overflow-hidden ${flip ? "sm:order-2" : ""}`}>
                  <FinanceImage
                    media={it.media}
                    sizes="(min-width:1024px) 24vw, (min-width:640px) 40vw, 100vw"
                    className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex flex-col p-6 sm:p-7">
                  <span className="font-mono text-xs text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-xl font-medium text-text">{it.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{it.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Technique 3: the frame is the inverted shape (rectangle minus a chevron),
    so the photo only shows through the cut-out and the copy sits inside it. */
export function FinanceMidCta() {
  const c = financeCta.mid;
  return (
    <section aria-labelledby="fin-mid-cta" className="theme-dark relative isolate overflow-hidden bg-[#070b1a] text-text">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-parallax="-6" className="absolute inset-[-10%]">
            <FinanceImage media={c.media} sizes="100vw" />
          </div>
          <div className="absolute inset-0 bg-scrim-strong" />
        </div>
        <div aria-hidden="true" className={s.invertFrame} />
        <svg aria-hidden="true" className={s.invertEdge} viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points="5,12 56,12 63,50 56,88 5,88" fill="none" stroke="#3fe0ff" strokeOpacity="0.55" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="relative grid min-h-[30rem] items-center gap-8 px-10 py-20 sm:px-16 md:grid-cols-[minmax(0,0.6fr)_minmax(0,0.4fr)] md:px-[8%]">
          <div data-reveal className="max-w-xl">
            <p className="lglass inline-flex rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent">{c.eyebrow}</p>
            <h2 id="fin-mid-cta" className="mt-5 font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-5 leading-relaxed text-muted">{c.body}</p>
          </div>
          <div data-reveal data-reveal-delay="0.15" className="md:justify-self-end">
            <Link
              href="/#start"
              data-magnetic
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-accent px-7 font-semibold text-[#03202a] transition-transform hover:-translate-y-0.5"
            >
              Get in touch <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinanceClients() {
  return (
    <section aria-labelledby="fin-clients" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="fin-clients" eyebrow={financeClients.eyebrow} title={financeClients.title} align="center" />
        <ul data-stagger className="mt-16 grid gap-6 md:grid-cols-3">
          {financeClients.items.map((it) => (
            <li key={it.title} data-stagger-item className={`group relative aspect-[3/4] overflow-hidden ${s.arch}`}>
              <FinanceImage
                media={it.media}
                sizes="(min-width:768px) 30vw, 100vw"
                className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
              />
              <div className="theme-dark absolute inset-x-3 bottom-3 rounded-[1.25rem] border border-white/15 bg-[#070b1a]/80 p-5 text-text backdrop-blur-md">
                <h3 className="font-display text-xl font-medium">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FinanceBenefits() {
  return (
    <section aria-labelledby="fin-benefits" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="fin-benefits" eyebrow={financeBenefits.eyebrow} title={financeBenefits.title} align="center" />
        <ul data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {financeBenefits.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              data-glass
              className={`lglass glass-distort p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 ${s.notch}`}
            >
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-2/10 font-mono text-sm text-accent-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-display text-xl font-medium text-text">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FinanceSegments() {
  return (
    <section aria-labelledby="fin-segments" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="fin-segments" eyebrow={financeSegments.eyebrow} title={financeSegments.title} />
        <ol data-stagger className="mt-12 border-t border-border">
          {financeSegments.items.map((it, i) => (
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
                className="hidden size-11 items-center justify-center rounded-full border border-border text-text transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-accent-2 group-hover:bg-accent-2 group-hover:text-on-accent sm:inline-flex"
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

/** Technique 4: two floats with polygon shape-outside squeeze the statement
    into a diamond in the middle, like shape-inside. Plain centred text below md. */
export function FinanceFinalCta() {
  const c = financeCta.final;
  return (
    <section aria-labelledby="fin-final" className="theme-dark relative isolate overflow-hidden bg-[#070b1a] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25">
        <FinanceImage media={c.media} sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#070b1a]/80" />
      <div className="mx-auto max-w-5xl px-5 sm:px-10">
        <div data-reveal className={s.inside}>
          <span aria-hidden="true" className={s.insideLeft} />
          <span aria-hidden="true" className={s.insideRight} />
          <h2 id="fin-final" className="pt-6 font-display text-3xl font-medium leading-[1.12] text-balance sm:text-4xl">
            {c.title}
          </h2>
          <p className="mt-4 text-muted">{c.body}</p>
        </div>
        <div data-reveal data-reveal-delay="0.15" className="clear-both mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/#start"
            data-magnetic
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-[#070b1a] transition-transform hover:-translate-y-0.5"
          >
            Start your project <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/#industries" className="lglass inline-flex min-h-13 items-center gap-2 rounded-full px-7 font-semibold text-text">
            <Check aria-hidden="true" className="size-4 text-accent" /> Other industries
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Unsplash credits for every synced photo the page shows. */
export function FinanceCredits({ media }: { media: FinanceMedia[] }) {
  const credits = media
    .filter((m): m is Extract<FinanceMedia, { photo: string }> => "photo" in m)
    .map((m) => photo(m.photo))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    // One credit per photographer, even when two of their photos appear.
    .filter((p, i, all) => all.findIndex((q) => q.author === p.author) === i);
  if (!credits.length) return null;
  return (
    <p className="theme-dark bg-[#070b1a] px-5 pb-10 text-center text-xs text-faint sm:px-10">
      Photos on Unsplash by{" "}
      {credits.map((p, i) => (
        <span key={p.id}>
          <a href={p.photoUrl} className="underline underline-offset-2 hover:text-text" rel="noopener" target="_blank">
            {p.author}
          </a>
          {i < credits.length - 1 ? ", " : "."}
        </span>
      ))}
    </p>
  );
}
