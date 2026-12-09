import Link from "next/link";
import { ArrowUpRight, Check, CircleCheck } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { photo } from "@/lib/photos";
import {
  transportBand,
  transportBenefits,
  transportCta,
  transportIntro,
  transportServices,
  transportSolutions,
  type TransportMedia,
} from "@/content/pages/transportation";
import { TransportImage } from "./TransportImage";
import { s } from "./shapes";

/* Server components. Motion comes from the page's MotionProvider through data
   attributes (data-reveal, data-stagger, data-parallax, data-float), so the
   HTML is complete and visible without JavaScript. */

export function TransportIntro() {
  const [before, after] = transportIntro.title.split(transportIntro.highlight);
  return (
    <section aria-labelledby="tr-intro" className={`relative bg-bg-deep py-24 sm:py-32 ${s.seamTop}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-2">
        <div>
          <SectionHeader
            id="tr-intro"
            eyebrow={transportIntro.eyebrow}
            title={
              <>
                {before}
                <span className="text-accent-2">{transportIntro.highlight}</span>
                {after}
              </>
            }
          />
          <div data-reveal data-reveal-delay="0.1" className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {transportIntro.paragraphs.map((p) => (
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
          <div aria-hidden="true" data-float className={`absolute -inset-3 translate-x-4 bg-[#ffb547]/25 ${s.laneFrame}`} />
          <div className={`relative aspect-[5/4] overflow-hidden ${s.laneFrame}`}>
            <div data-parallax="-8" className="absolute inset-[-8%]">
              <TransportImage media={transportIntro.media} sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A bento of eight solutions: cards 1, 4, 5 and 8 span two columns, so the
    twelve cells tile three full rows of four on large screens. */
const WIDE = new Set([0, 3, 4, 7]);

export function TransportSolutions() {
  return (
    <section id="solutions" aria-labelledby="tr-solutions" className="scroll-mt-24 bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="tr-solutions" eyebrow={transportSolutions.eyebrow} title={transportSolutions.title} intro={transportSolutions.lead} />
        <ol data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {transportSolutions.items.map((it, i) => {
            const wide = WIDE.has(i);
            return (
              <li
                key={it.title}
                data-stagger-item
                data-glass
                className={`lglass glass-distort group flex flex-col overflow-hidden rounded-glass ${s.notch} ${wide ? "lg:col-span-2" : ""}`}
              >
                <div className={`relative overflow-hidden ${wide ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                  <TransportImage
                    media={it.media}
                    sizes={wide ? "(min-width:1024px) 45vw, (min-width:640px) 50vw, 100vw" : "(min-width:1024px) 22vw, (min-width:640px) 50vw, 100vw"}
                    className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
                  />
                  <span className="lglass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-xs text-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-medium text-text">{it.title}</h3>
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

/** Technique 3: the frame is the inverted shape (rectangle minus a road-sign
    arrow), so the photo only shows through the sign and the copy sits in it. */
export function TransportMidCta() {
  const c = transportCta.mid;
  return (
    <section aria-labelledby="tr-mid-cta" className="theme-dark relative isolate overflow-hidden bg-[#060a16] text-text">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-parallax="-6" className="absolute inset-[-10%]">
            <TransportImage media={c.media} sizes="100vw" />
          </div>
          <div className="absolute inset-0 bg-scrim-strong" />
        </div>
        <div aria-hidden="true" className={s.invertFrame} />
        <svg aria-hidden="true" className={s.invertEdge} viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon
            points="5,14 62,14 74,50 62,86 5,86"
            fill="none"
            stroke="#ffb547"
            strokeOpacity="0.7"
            strokeWidth="0.15"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="relative grid min-h-[30rem] items-center gap-8 px-10 py-20 sm:px-16 md:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] md:px-[8%]">
          <div data-reveal className="max-w-xl">
            <p className="lglass inline-flex rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#ffb547]">{c.eyebrow}</p>
            <h2 id="tr-mid-cta" className="mt-5 font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-5 leading-relaxed text-muted">{c.body}</p>
          </div>
          <div data-reveal data-reveal-delay="0.15" className="md:justify-self-end">
            <Link
              href="/#start"
              data-magnetic
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[#ffb547] px-7 font-semibold text-[#2a1800] transition-transform hover:-translate-y-0.5"
            >
              Talk to us <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Four services as alternating rows: photo on one side, copy on the other. */
export function TransportServices() {
  return (
    <section aria-labelledby="tr-services" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="tr-services" eyebrow={transportServices.eyebrow} title={transportServices.title} />
        <ol className="mt-16 space-y-16 sm:space-y-24">
          {transportServices.items.map((it, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={it.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div data-reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <div className={`relative aspect-[16/11] overflow-hidden rounded-[1.75rem] ${s.notch}`}>
                    <div data-parallax={flip ? "6" : "-6"} className="absolute inset-[-8%]">
                      <TransportImage media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    data-float
                    className={`lglass absolute -bottom-5 ${flip ? "-left-3" : "-right-3"} rounded-2xl px-4 py-3 font-mono text-xs text-text`}
                  >
                    <span className="mr-2 inline-block size-2 rounded-full bg-[#ffb547]" />
                    Service {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div data-reveal data-reveal-delay="0.1">
                  <h3 className="font-display text-3xl font-medium leading-tight text-text sm:text-4xl">{it.title}</h3>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{it.body}</p>
                  <ul className="mt-6 space-y-3">
                    {it.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-text">
                        <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-2" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Technique 1: a circular photo floated with shape-outside: circle(50%), so
    the band's short statement wraps its curve. Plain block below 900px. */
export function TransportBand() {
  const b = transportBand;
  return (
    <section aria-labelledby="tr-band" className="theme-dark relative isolate overflow-hidden bg-[#0b1129] py-24 text-text sm:py-28">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="absolute -left-24 top-1/2 -z-10 size-[28rem] -translate-y-1/2 rounded-full bg-[#ffb547]/10 blur-[110px]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div data-reveal>
          <div aria-hidden="true" className={s.circle}>
            <TransportImage media={b.media} sizes="240px" />
            <span className="absolute inset-0 rounded-full ring-2 ring-inset ring-[#ffb547]/70" />
          </div>
          <p className="font-mono text-eyebrow font-medium uppercase text-[#ffb547]">{b.eyebrow}</p>
          <h2 id="tr-band" className="mt-4 font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl lg:text-6xl">
            {b.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{b.body}</p>
        </div>
        <div className="clear-both" />
      </div>
    </section>
  );
}

export function TransportBenefits() {
  return (
    <section aria-labelledby="tr-benefits" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="tr-benefits" eyebrow={transportBenefits.eyebrow} title={transportBenefits.title} />
        <ul data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {transportBenefits.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              data-glass
              className={`lglass glass-distort relative overflow-hidden p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 ${s.notch}`}
            >
              <span aria-hidden="true" className={`absolute inset-x-7 top-0 h-[2px] ${s.road}`} />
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

/** Technique 2: a chevron float whose shape-outside and clip-path match, so
    the closing statement wraps its slanted edges. lg screens only. */
export function TransportFinalCta() {
  const c = transportCta.final;
  return (
    <section aria-labelledby="tr-final" className="theme-dark relative isolate overflow-hidden bg-[#060a16] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25">
        <TransportImage media={c.media} sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#060a16]/80" />
      <div className="mx-auto max-w-4xl px-5 sm:px-10">
        <div data-reveal>
          <span aria-hidden="true" className={s.chevron} />
          <h2 id="tr-final" className="pt-2 font-display text-3xl font-medium leading-[1.12] text-balance sm:text-5xl">
            {c.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{c.body}</p>
        </div>
        <div data-reveal data-reveal-delay="0.15" className="clear-both mt-10 flex flex-wrap gap-3">
          <Link
            href="/#start"
            data-magnetic
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-[#060a16] transition-transform hover:-translate-y-0.5"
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
export function TransportCredits({ media }: { media: TransportMedia[] }) {
  const credits = media
    .map((m) => photo(m.photo))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    // One credit per photographer, even when two of their photos appear.
    .filter((p, i, all) => all.findIndex((q) => q.author === p.author) === i);
  if (!credits.length) return null;
  return (
    <p className="theme-dark bg-[#060a16] px-5 pb-10 text-center text-xs text-faint sm:px-10">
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
