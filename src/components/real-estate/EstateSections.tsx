import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mic } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { photo } from "@/lib/photos";
import {
  estateAreas,
  estateBenefits,
  estateCta,
  estateIntro,
  estateVoice,
  type EstateMedia,
} from "@/content/pages/real-estate";
import { EstateImage } from "./EstateImage";
import { HOUSE_POINTS, s } from "./shapes";

/* Server components. Motion comes from the page's MotionProvider through data
   attributes (data-reveal, data-stagger, data-parallax, data-float), so the
   HTML is complete and visible without JavaScript. */

export function EstateIntro() {
  const [before, after] = estateIntro.title.split(estateIntro.highlight);
  return (
    <section aria-labelledby="re-intro" className={`relative bg-bg-deep pb-24 pt-32 sm:pb-32 sm:pt-40 ${s.seamTop}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-2">
        <div>
          <SectionHeader
            id="re-intro"
            eyebrow={estateIntro.eyebrow}
            title={
              <>
                {before}
                <span className="text-accent-2">{estateIntro.highlight}</span>
                {after}
              </>
            }
          />
          <div data-reveal data-reveal-delay="0.1" className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {estateIntro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <Link
            data-reveal
            data-reveal-delay="0.2"
            href="/#start"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-2 px-6 font-semibold text-on-accent shadow-[var(--shadow-accent)] transition-transform hover:-translate-y-0.5"
          >
            Get a demo <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        {/* A gabled frame: the photo sits in a house outline, with a copper
            echo floating behind it. Decorative, no text inside. */}
        <div data-reveal className="relative">
          <div aria-hidden="true" data-float className={`absolute -inset-3 -translate-x-4 translate-y-2 bg-[#ff9e7a]/25 ${s.house}`} />
          <div className={`relative aspect-[5/4] overflow-hidden ${s.house}`}>
            <div data-parallax="-8" className="absolute inset-[-8%]">
              <EstateImage media={estateIntro.media} sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Seven build areas as alternating rows: photo on one side, a problem →
    solution ledger on the other. Plain rows, no shapes on the copy. */
export function EstateAreas() {
  return (
    <section id="build-areas" aria-labelledby="re-areas" className="scroll-mt-24 bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="re-areas" eyebrow={estateAreas.eyebrow} title={estateAreas.title} intro={estateAreas.lead} align="center" />
        <ol className="mt-20 space-y-20 sm:space-y-28">
          {estateAreas.items.map((it, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={it.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div data-reveal className={`relative ${flip ? "" : "lg:order-2"}`}>
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-[1.75rem] ${s.plot}`}>
                    <div data-parallax={flip ? "6" : "-6"} className="absolute inset-[-8%]">
                      <EstateImage media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    data-float
                    className={`lglass absolute -bottom-5 ${flip ? "-right-3" : "-left-3"} rounded-2xl px-4 py-3 font-mono text-xs text-text`}
                  >
                    <span className="mr-2 inline-block size-2 rounded-full bg-[#ff9e7a]" />
                    Area {String(i + 1).padStart(2, "0")} of {String(estateAreas.items.length).padStart(2, "0")}
                  </span>
                </div>
                <div data-reveal data-reveal-delay="0.1">
                  <p className="font-mono text-xs text-accent-2">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-text sm:text-4xl">{it.title}</h3>
                  <div aria-hidden="true" className={`mt-4 h-[2px] w-28 ${s.survey}`} />
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{it.body}</p>
                  <ul data-stagger className="mt-7 space-y-2.5" aria-label={`${it.title}: problems and what we build`}>
                    {it.rows.map(([problem, fix]) => (
                      <li
                        key={fix}
                        data-stagger-item
                        data-glass
                        className={`lglass group grid grid-cols-1 gap-1 px-5 py-3.5 text-sm transition-transform duration-500 ease-[var(--ease-out-soft)] hover:translate-x-1 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center sm:gap-4 ${s.notch}`}
                      >
                        <span className="text-muted">
                          <span className="sr-only">Problem: </span>
                          {problem}
                        </span>
                        <ArrowRight aria-hidden="true" className="hidden size-4 text-[#ff9e7a] transition-transform group-hover:translate-x-1 sm:block" />
                        <span className="font-semibold text-text">
                          <span className="sr-only">We build: </span>
                          {fix}
                        </span>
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

/** Technique 3: the frame is the inverted shape (the rectangle minus a
    house), so the photo shows only through the house and the copy sits in
    its body. Below 900px the cut-out falls back to a plain inset rectangle. */
export function EstateMidCta() {
  const c = estateCta.mid;
  return (
    <section aria-labelledby="re-mid-cta" className="theme-dark relative isolate overflow-hidden bg-[#070b14] text-text">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-parallax="-6" className="absolute inset-[-10%]">
            <EstateImage media={c.media} sizes="100vw" />
          </div>
          <div className="absolute inset-0 bg-scrim-strong" />
        </div>
        <div aria-hidden="true" className={s.invertFrame} />
        <svg aria-hidden="true" className={s.invertEdge} viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points={HOUSE_POINTS} fill="none" stroke="#ff9e7a" strokeOpacity="0.75" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="relative grid min-h-[30rem] items-end gap-8 px-10 py-20 sm:px-16 md:h-[40rem] md:grid-cols-[minmax(0,0.6fr)_minmax(0,0.4fr)] md:px-[7%] md:pb-[5.5rem] md:pt-[15rem]">
          <div data-reveal className="max-w-xl">
            <p className="lglass inline-flex rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#ff9e7a]">{c.eyebrow}</p>
            <h2 id="re-mid-cta" className="mt-5 font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-5 leading-relaxed text-muted">{c.body}</p>
          </div>
          <div data-reveal data-reveal-delay="0.15" className="md:justify-self-end md:self-center">
            <Link
              href="/#start"
              data-magnetic
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[#ff9e7a] px-7 font-semibold text-[#2b1208] transition-transform hover:-translate-y-0.5"
            >
              Talk to us <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Technique 1: a circular image floated with shape-outside: circle(50%), so
    the band's short statement wraps its curve. Plain block below 900px. */
export function EstateVoice() {
  const b = estateVoice;
  return (
    <section aria-labelledby="re-voice" className="theme-dark relative isolate overflow-hidden bg-[#0b1226] py-24 text-text sm:py-28">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="absolute -right-24 top-1/2 -z-10 size-[28rem] -translate-y-1/2 rounded-full bg-[#ff9e7a]/12 blur-[110px]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div data-reveal>
          <div aria-hidden="true" className={s.circle}>
            <EstateImage media={b.media} sizes="240px" />
            <span className="absolute inset-0 rounded-full ring-2 ring-inset ring-[#ff9e7a]/70" />
          </div>
          <p className="flex items-center gap-2 font-mono text-eyebrow font-medium uppercase text-[#ff9e7a]">
            <Mic aria-hidden="true" className="size-4" />
            {b.eyebrow}
          </p>
          <h2 id="re-voice" className="mt-4 font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl lg:text-[3.1rem]">
            {b.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{b.body}</p>
        </div>
        <div className="clear-both" />
      </div>
    </section>
  );
}

export function EstateBenefits() {
  return (
    <section aria-labelledby="re-benefits" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="re-benefits" eyebrow={estateBenefits.eyebrow} title={estateBenefits.title} />
        <ul data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {estateBenefits.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              data-glass
              className={`lglass glass-distort relative overflow-hidden p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 ${s.plot}`}
            >
              <span aria-hidden="true" className={`absolute inset-x-7 top-0 h-[2px] ${s.survey}`} />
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

/** Technique 2: a gabled-house float whose shape-outside and clip-path match,
    so the closing statement wraps its roof line. lg screens only. */
export function EstateFinalCta() {
  const c = estateCta.final;
  return (
    <section aria-labelledby="re-final" className="theme-dark relative isolate overflow-hidden bg-[#070b14] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25">
        <EstateImage media={c.media} sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#070b14]/80" />
      <div className="mx-auto max-w-4xl px-5 sm:px-10">
        <div data-reveal>
          <span aria-hidden="true" className={s.gable} />
          <h2 id="re-final" className="pt-6 font-display text-3xl font-medium leading-[1.12] text-balance sm:text-5xl">
            {c.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{c.body}</p>
        </div>
        <div data-reveal data-reveal-delay="0.15" className="clear-both mt-10 flex flex-wrap gap-3">
          <Link
            href="/#start"
            data-magnetic
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-[#070b14] transition-transform hover:-translate-y-0.5"
          >
            Request a free consultation <ArrowUpRight aria-hidden="true" className="size-4" />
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
export function EstateCredits({ media }: { media: EstateMedia[] }) {
  const credits = media
    .map((m) => ("photo" in m ? photo(m.photo) : undefined))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    // One credit per photographer, even when two of their photos appear.
    .filter((p, i, all) => all.findIndex((q) => q.author === p.author) === i);
  if (!credits.length) return null;
  return (
    <p className="theme-dark bg-[#070b14] px-5 pb-10 text-center text-xs text-faint sm:px-10">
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
