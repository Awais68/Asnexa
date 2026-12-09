import Link from "next/link";
import { ArrowUpRight, CircleCheck, Plus, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { photo } from "@/lib/photos";
import {
  healthcareBand,
  healthcareBenefits,
  healthcareCta,
  healthcareIntro,
  healthcareServices,
  healthcareShift,
  healthcareSizes,
  healthcareSolutions,
  healthcareWhy,
  type HealthMedia,
} from "@/content/pages/healthcare";
import { HealthImage } from "./HealthImage";
import { ECG_BEAT, s } from "./shapes";

/* Server components. Motion comes from the page's MotionProvider through data
   attributes (data-reveal, data-stagger, data-parallax, data-float,
   data-count), so the HTML is complete and visible without JavaScript. */

function Highlight({ title, highlight, className = "text-accent-2" }: { title: string; highlight: string; className?: string }) {
  const [before, after] = title.split(highlight);
  return (
    <>
      {before}
      <span className={className}>{highlight}</span>
      {after}
    </>
  );
}

export function HealthIntro() {
  const c = healthcareIntro;
  return (
    <section aria-labelledby="hc-intro" className={`relative overflow-x-clip bg-bg-deep py-24 sm:py-32 ${s.seamTop}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <SectionHeader id="hc-intro" eyebrow={c.eyebrow} title={<Highlight title={c.title} highlight={c.highlight} />} />
          <div data-reveal data-reveal-delay="0.1" className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {c.paragraphs.map((p) => (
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

        <div data-reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden="true" data-float className={`absolute -inset-3 translate-x-3 bg-gradient-to-b from-[#4fe3c1]/30 to-accent-2/20 ${s.arch}`} />
          <div className={`relative aspect-[4/5] overflow-hidden ${s.arch}`}>
            <div data-parallax="-8" className="absolute inset-[-8%]">
              <HealthImage media={c.media} sizes="(min-width:1024px) 40vw, 100vw" />
            </div>
          </div>
          <div data-float className="lglass absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-text sm:-left-8">
            <ShieldCheck aria-hidden="true" className="size-5 text-[#4fe3c1]" />
            <span>
              <span className="block font-semibold">HIPAA- and GDPR-ready</span>
              <span className="font-mono text-xs text-faint">PHI encrypted · access logged</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Published figures, each linked to its source, beside the neural visual. */
export function HealthShift() {
  const c = healthcareShift;
  return (
    <section aria-labelledby="hc-shift" className="relative overflow-hidden bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="hc-shift" eyebrow={c.eyebrow} title={<Highlight title={c.title} highlight={c.highlight} />} intro={c.lead} />
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div data-reveal className={`relative min-h-80 overflow-hidden rounded-[2rem] ${s.tag}`}>
            <div data-parallax="-6" className="absolute inset-[-8%]">
              <HealthImage media={c.media} sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#050b18]/85 to-transparent" />
            <svg aria-hidden="true" viewBox="0 0 200 40" className={`absolute bottom-6 left-6 h-10 w-60 ${s.ecg}`} fill="none">
              <path pathLength="100" d={`M0,26 ${ECG_BEAT} ${ECG_BEAT}`} stroke="#4fe3c1" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
          <ul data-stagger className="grid gap-5">
            {c.stats.map((st) => (
              <li key={st.source} data-stagger-item data-glass className={`lglass relative overflow-hidden p-7 ${s.tag}`}>
                <p className="font-display text-5xl font-medium tracking-tight text-accent-2 sm:text-6xl">
                  <span data-count={st.value} data-suffix={st.suffix}>
                    {st.value.toLocaleString("en-US")}
                    {st.suffix}
                  </span>
                </p>
                <p className="mt-3 max-w-md leading-relaxed text-muted">{st.label}</p>
                <a
                  href={st.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center gap-1 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-faint underline-offset-4 hover:text-text hover:underline"
                >
                  Source: {st.source} <ArrowUpRight aria-hidden="true" className="size-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** A bento of ten solutions: the first and last cards span two columns. */
export function HealthSolutions() {
  const c = healthcareSolutions;
  return (
    <section id="solutions" aria-labelledby="hc-solutions" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="hc-solutions" eyebrow={c.eyebrow} title={c.title} intro={c.lead} />
        <ol data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((it, i) => {
            const wide = i === 0 || i === c.items.length - 1;
            return (
              <li
                key={it.title}
                data-stagger-item
                data-glass
                className={`lglass glass-distort group flex flex-col overflow-hidden rounded-glass ${wide ? "lg:col-span-2" : ""}`}
              >
                <div className={`relative overflow-hidden ${wide ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                  <HealthImage
                    media={it.media}
                    sizes={wide ? "(min-width:1024px) 45vw, (min-width:640px) 50vw, 100vw" : "(min-width:1024px) 22vw, (min-width:640px) 50vw, 100vw"}
                    className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050b18]/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="lglass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-xs text-text">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    aria-hidden="true"
                    className="lglass absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-text opacity-0 transition-all duration-500 group-hover:rotate-90 group-hover:opacity-100"
                  >
                    <Plus className="size-4" />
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

/** Technique 3: the frame is the inverted shape (the rectangle minus a tag
    window and a medical cross), so the photo shows only through the cut-outs
    and the copy sits inside the tag. */
export function HealthMidCta() {
  const c = healthcareCta.mid;
  return (
    <section aria-labelledby="hc-mid-cta" className="theme-dark relative isolate overflow-hidden bg-[#050b18] text-text">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-parallax="-6" className="absolute inset-[-10%]">
            <HealthImage media={c.media} sizes="100vw" />
          </div>
          <div className="absolute inset-0 bg-[#050b18]/70" />
        </div>
        <div aria-hidden="true" className={s.invertFrame} />
        <svg aria-hidden="true" className={s.invertEdge} viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points="8,12 62,12 65,18 65,82 62,88 8,88 5,82 5,18" fill="none" stroke="#4fe3c1" strokeOpacity="0.7" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
          <polygon
            points="76.5,26 83.5,26 83.5,41 89,41 89,59 83.5,59 83.5,74 76.5,74 76.5,59 71,59 71,41 76.5,41"
            fill="#4fe3c1"
            fillOpacity="0.12"
            stroke="#4fe3c1"
            strokeOpacity="0.9"
            strokeWidth="0.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="relative grid min-h-[30rem] items-center gap-8 px-10 py-20 sm:px-16 md:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] md:px-[8%]">
          <div data-reveal className="max-w-xl">
            <p className="lglass inline-flex rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#4fe3c1]">{c.eyebrow}</p>
            <h2 id="hc-mid-cta" className="mt-5 font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-5 leading-relaxed text-muted">{c.body}</p>
            <Link
              href="/#start"
              data-magnetic
              className="mt-8 inline-flex min-h-13 items-center gap-2 rounded-full bg-[#4fe3c1] px-7 font-semibold text-[#032b24] transition-transform hover:-translate-y-0.5"
            >
              Get in touch <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Four services as alternating rows: photo on one side, copy on the other. */
export function HealthServices() {
  const c = healthcareServices;
  return (
    <section aria-labelledby="hc-services" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="hc-services" eyebrow={c.eyebrow} title={c.title} />
        <ol className="mt-16 space-y-16 sm:space-y-24">
          {c.items.map((it, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={it.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div data-reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <div className={`relative aspect-[16/11] overflow-hidden rounded-[2rem] ${s.tag}`}>
                    <div data-parallax={flip ? "6" : "-6"} className="absolute inset-[-8%]">
                      <HealthImage media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
                    </div>
                  </div>
                  <span aria-hidden="true" data-float className={`lglass absolute -bottom-5 ${flip ? "-left-3" : "-right-3"} rounded-2xl px-4 py-3 font-mono text-xs text-text`}>
                    <span className="mr-2 inline-block size-2 rounded-full bg-[#4fe3c1]" />
                    Service {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div data-reveal data-reveal-delay="0.1">
                  <p className="font-mono text-xs text-accent-2">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-text sm:text-4xl">{it.title}</h3>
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
export function HealthBand() {
  const b = healthcareBand;
  return (
    <section aria-labelledby="hc-band" className="theme-dark relative isolate overflow-hidden bg-[#0a1430] py-24 text-text sm:py-28">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="absolute -left-24 top-1/2 -z-10 size-[28rem] -translate-y-1/2 rounded-full bg-[#4fe3c1]/12 blur-[110px]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div data-reveal>
          <div aria-hidden="true" className={s.circle}>
            <HealthImage media={b.media} sizes="240px" />
            <span className="absolute inset-0 rounded-full ring-2 ring-inset ring-[#4fe3c1]/70" />
          </div>
          <p className="font-mono text-eyebrow font-medium uppercase text-[#4fe3c1]">{b.eyebrow}</p>
          <h2 id="hc-band" className="mt-4 font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl lg:text-6xl">
            {b.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{b.body}</p>
          <Link href="/#start" className="lglass mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-text">
            Hire healthcare software developers <ArrowUpRight aria-hidden="true" className="size-4 text-[#4fe3c1]" />
          </Link>
        </div>
        <div className="clear-both" />
      </div>
    </section>
  );
}

export function HealthBenefits() {
  const c = healthcareBenefits;
  return (
    <section aria-labelledby="hc-benefits" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="hc-benefits" eyebrow={c.eyebrow} title={c.title} />
        <ul data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              data-glass
              className={`lglass glass-distort group relative overflow-hidden p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 ${s.tag}`}
            >
              <svg aria-hidden="true" viewBox="0 0 200 40" className={`absolute right-5 top-6 h-6 w-28 opacity-40 transition-opacity group-hover:opacity-100 ${s.ecg}`} fill="none">
                <path pathLength="100" d={`M0,26 ${ECG_BEAT} ${ECG_BEAT}`} stroke="currentColor" className="text-accent-2" strokeWidth="2" strokeLinejoin="round" />
              </svg>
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

/** Organisation sizes as an index list; each row lights up on hover. */
export function HealthSizes() {
  const c = healthcareSizes;
  return (
    <section aria-labelledby="hc-sizes" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="hc-sizes" eyebrow={c.eyebrow} title={c.title} />
        <ol data-stagger className="mt-12 border-t border-border">
          {c.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              className="group relative grid gap-3 border-b border-border py-8 transition-colors md:grid-cols-[4rem_minmax(0,16rem)_minmax(0,1fr)_3rem] md:items-start md:gap-8"
            >
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0 bg-gradient-to-r from-accent-2/10 to-transparent transition-all duration-500 group-hover:w-full" />
              <span className="relative font-mono text-sm text-accent-2">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="relative font-display text-2xl font-medium text-text">{it.title}</h3>
              <p className="relative max-w-2xl leading-relaxed text-muted">{it.body}</p>
              <span
                aria-hidden="true"
                className="relative hidden size-10 items-center justify-center rounded-full border border-border text-muted transition-all duration-500 group-hover:rotate-45 group-hover:border-accent-2 group-hover:text-accent-2 md:flex"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function HealthWhy() {
  const c = healthcareWhy;
  return (
    <section aria-labelledby="hc-why" className="theme-dark relative isolate overflow-hidden bg-[#050b18] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-50" />
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 size-[40rem] -translate-x-1/2 rounded-full bg-[#4fe3c1]/10 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="hc-why" eyebrow={c.eyebrow} title={c.title} />
        <ul data-stagger className="mt-14 grid gap-5 lg:grid-cols-3">
          {c.items.map((it, i) => (
            <li key={it.title} data-stagger-item data-glass className={`lglass relative overflow-hidden p-8 ${s.tag}`}>
              <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-[#4fe3c1]/12 text-[#4fe3c1]">
                <ShieldCheck className="size-5" />
              </span>
              <p className="mt-6 font-mono text-xs text-[#4fe3c1]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-2xl font-medium leading-snug">{it.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Technique 2: a medical cross whose shape-outside and clip-path match, so
    the closing statement wraps its exact outline. lg screens only. */
export function HealthFinalCta() {
  const c = healthcareCta.final;
  return (
    <section aria-labelledby="hc-final" className="theme-dark relative isolate overflow-hidden bg-[#050b18] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25">
        <HealthImage media={c.media} sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#050b18]/90 via-[#050b18]/75 to-[#050b18]" />
      <div className="mx-auto max-w-4xl px-5 sm:px-10">
        <div data-reveal>
          <span aria-hidden="true" data-float className={s.cross} />
          <h2 id="hc-final" className="pt-2 font-display text-3xl font-medium leading-[1.12] text-balance sm:text-5xl">
            {c.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{c.body}</p>
        </div>
        <div data-reveal data-reveal-delay="0.15" className="clear-both mt-10 flex flex-wrap gap-3">
          <Link
            href="/#start"
            data-magnetic
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-[#050b18] transition-transform hover:-translate-y-0.5"
          >
            Get your project done <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/#industries" className="lglass inline-flex min-h-13 items-center gap-2 rounded-full px-7 font-semibold text-text">
            Other industries
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Unsplash credits for every synced photo the page shows. */
export function HealthCredits({ media }: { media: HealthMedia[] }) {
  const credits = media
    .filter((m): m is Extract<HealthMedia, { photo: string }> => "photo" in m)
    .map((m) => photo(m.photo))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    // One credit per photographer, even when two of their photos appear.
    .filter((p, i, all) => all.findIndex((q) => q.author === p.author) === i);
  if (!credits.length) return null;
  return (
    <p className="theme-dark bg-[#050b18] px-5 pb-10 text-center text-xs text-faint sm:px-10">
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
