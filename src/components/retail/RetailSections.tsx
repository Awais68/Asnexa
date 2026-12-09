import Link from "next/link";
import { ArrowUpRight, Check, CircleCheck, Clock3, Network, ShieldCheck, Tag, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { photo } from "@/lib/photos";
import {
  retailBand,
  retailCta,
  retailIntro,
  retailOutcomes,
  retailProblems,
  retailSolutions,
  retailTech,
  type RetailMedia,
} from "@/content/pages/retail";
import { RetailImage } from "./RetailImage";
import { ROSE, s } from "./shapes";

/* Server components. Motion comes from the page's MotionProvider through data
   attributes (data-reveal, data-stagger, data-parallax, data-float), so the
   HTML is complete and visible without JavaScript. */

const problemIcons: Record<string, LucideIcon> = {
  forecast: TrendingUp,
  people: Users,
  shield: ShieldCheck,
  clock: Clock3,
  channels: Network,
  tag: Tag,
};

export function RetailIntro() {
  const [before, after] = retailIntro.title.split(retailIntro.highlight);
  return (
    <section aria-labelledby="rt-intro" className="relative bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-2">
        <div>
          <SectionHeader
            id="rt-intro"
            eyebrow={retailIntro.eyebrow}
            title={
              <>
                {before}
                <span className="text-accent-2">{retailIntro.highlight}</span>
                {after}
              </>
            }
          />
          <div data-reveal data-reveal-delay="0.1" className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {retailIntro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <dl data-stagger className="mt-9 grid max-w-xl gap-4 sm:grid-cols-2">
            {retailIntro.facts.map((f) => (
              <div key={f.label} data-stagger-item data-glass className={`lglass glass-distort flex flex-col px-6 py-5 ${s.notch}`}>
                <dt className="order-2 mt-1 text-sm text-muted">{f.label}</dt>
                <dd className="font-display text-3xl font-medium text-text">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal className="relative">
          <div aria-hidden="true" data-float className={`absolute -inset-3 translate-x-4 bg-gradient-to-br from-[#ff7aa2]/30 to-[#b9a4ff]/30 ${s.arrowFrame}`} />
          <div className={`relative aspect-[5/4] overflow-hidden ${s.arrowFrame}`}>
            <div data-parallax="-8" className="absolute inset-[-8%]">
              <RetailImage media={retailIntro.media} sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
          </div>
          <p data-float className="lglass absolute -bottom-6 left-6 max-w-xs rounded-2xl px-4 py-3 text-sm text-text">
            {retailIntro.caption}
          </p>
        </div>
      </div>
    </section>
  );
}

/** Six problems as glass cards, under a torn-receipt edge from the dark band above. */
export function RetailProblems() {
  return (
    <section aria-labelledby="rt-problems" className={`relative bg-bg pb-24 sm:pb-32 ${s.zigzag}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="rt-problems" eyebrow={retailProblems.eyebrow} title={retailProblems.title} intro={retailProblems.lead} />
        <ul data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {retailProblems.items.map((it) => {
            const Icon = problemIcons[it.icon] ?? Tag;
            return (
              <li
                key={it.title}
                data-stagger-item
                data-glass
                className={`lglass glass-distort group relative overflow-hidden p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 ${s.notch}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#ff7aa2] to-[#b9a4ff] transition-transform duration-500 group-hover:scale-x-100"
                />
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent-2/10 text-accent-2">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-medium text-text">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{it.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Five product families as alternating rows; the photos sit in arrow frames. */
export function RetailSolutions() {
  return (
    <section id="solutions" aria-labelledby="rt-solutions" className="scroll-mt-24 bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="rt-solutions" eyebrow={retailSolutions.eyebrow} title={retailSolutions.title} intro={retailSolutions.lead} />
        <ol className="mt-16 space-y-20 sm:space-y-28">
          {retailSolutions.items.map((it, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={it.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div data-reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <div className={`relative aspect-[16/11] overflow-hidden ${flip ? s.arrowFrame : s.arrowFrameFlip}`}>
                    <div data-parallax={flip ? "6" : "-6"} className="absolute inset-[-8%]">
                      <RetailImage media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    data-float
                    className={`lglass absolute -bottom-5 ${flip ? "-left-3" : "-right-3"} rounded-2xl px-4 py-3 font-mono text-xs text-text`}
                  >
                    <span className="mr-2 inline-block size-2 rounded-full" style={{ background: ROSE }} />
                    Product family {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div data-reveal data-reveal-delay="0.1">
                  <p className="font-mono text-sm text-accent-2">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-text sm:text-4xl">{it.title}</h3>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{it.body}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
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

/** Dark bento of five technologies over a dimmed store photo. */
export function RetailTech() {
  return (
    <section aria-labelledby="rt-tech" className="theme-dark relative isolate overflow-hidden bg-[#0b0716] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-20">
        <RetailImage media={retailTech.media} sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b0716] via-[#0b0716]/85 to-[#0b0716]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader id="rt-tech" eyebrow={retailTech.eyebrow} title={retailTech.title} intro={retailTech.lead} />
          <Link
            data-reveal
            href="/services"
            className="lglass mt-8 inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-text"
          >
            View all services <ArrowUpRight aria-hidden="true" className="size-4 text-accent" />
          </Link>
        </div>
        <ul data-stagger className="grid gap-4 sm:grid-cols-2">
          {retailTech.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              data-glass
              className={`lglass glass-distort rounded-[1.5rem] p-6 ${i === retailTech.items.length - 1 ? "sm:col-span-2" : ""}`}
            >
              <p className="font-mono text-xs" style={{ color: ROSE }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-xl font-medium">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Technique 1: a circular photo floated with shape-outside: circle(50%), so
    the band's short statement wraps its curve. Plain block below 900px. */
export function RetailBand() {
  const b = retailBand;
  return (
    <section aria-labelledby="rt-band" className="theme-dark relative isolate overflow-hidden bg-[#140b24] py-24 text-text sm:py-28">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-50" />
      <div aria-hidden="true" className="absolute -left-24 top-1/2 -z-10 size-[28rem] -translate-y-1/2 rounded-full bg-[#ff7aa2]/15 blur-[110px]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div data-reveal>
          <div aria-hidden="true" className={s.circle}>
            <RetailImage media={b.media} sizes="240px" />
            <span className="absolute inset-0 rounded-full ring-2 ring-inset ring-[#ff7aa2]/70" />
          </div>
          <p className="font-mono text-eyebrow font-medium uppercase" style={{ color: ROSE }}>
            {b.eyebrow}
          </p>
          <h2 id="rt-band" className="mt-4 font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl lg:text-6xl">
            {b.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{b.body}</p>
        </div>
        <div className="clear-both" />
      </div>
    </section>
  );
}

export function RetailOutcomes() {
  return (
    <section aria-labelledby="rt-outcomes" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="rt-outcomes" eyebrow={retailOutcomes.eyebrow} title={retailOutcomes.title} />
        <ul data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {retailOutcomes.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              data-glass
              className={`lglass glass-distort relative overflow-hidden p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 ${s.ticket}`}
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

/** Technique 3: the frame is the inverted shape (rectangle minus a shopping-bag
    silhouette), so the photo only shows through the bag and the copy sits in it. */
export function RetailMidCta() {
  const c = retailCta.mid;
  return (
    <section aria-labelledby="rt-mid-cta" className="theme-dark relative isolate overflow-hidden bg-[#0b0716] text-text">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-parallax="-6" className="absolute inset-[-10%]">
            <RetailImage media={c.media} sizes="100vw" />
          </div>
          <div className="absolute inset-0 bg-scrim-strong" />
        </div>
        <div aria-hidden="true" className={s.invertFrame} />
        <svg aria-hidden="true" className={s.invertEdge} viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon
            points="6,24 22,24 27,9 45,9 50,24 66,24 70,90 2,90"
            fill="none"
            stroke={ROSE}
            strokeOpacity="0.75"
            strokeWidth="0.15"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="relative grid min-h-[34rem] items-center gap-8 px-10 py-20 sm:px-16 md:grid-cols-[minmax(0,0.64fr)_minmax(0,0.36fr)] md:px-[9%] md:pt-36">
          <div data-reveal className="max-w-xl">
            <p className="lglass inline-flex rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em]" style={{ color: ROSE }}>
              {c.eyebrow}
            </p>
            <h2 id="rt-mid-cta" className="mt-5 font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-5 leading-relaxed text-muted">{c.body}</p>
          </div>
          <div data-reveal data-reveal-delay="0.15" className="md:justify-self-end">
            <Link
              href="/#start"
              data-magnetic
              className="inline-flex min-h-13 items-center gap-2 rounded-full px-7 font-semibold text-[#2a0716] transition-transform hover:-translate-y-0.5"
              style={{ background: ROSE }}
            >
              Get in touch now <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Technique 2: a price-tag float whose shape-outside and clip-path match, so
    the closing statement wraps its pointed edge. lg screens only. */
export function RetailFinalCta() {
  const c = retailCta.final;
  return (
    <section aria-labelledby="rt-final" className="theme-dark relative isolate overflow-hidden bg-[#0b0716] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-30">
        <RetailImage media={c.media} sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0b0716]/80" />
      <div className="mx-auto max-w-4xl px-5 sm:px-10">
        <div data-reveal>
          <span aria-hidden="true" data-float className={s.tag} />
          <h2 id="rt-final" className="pt-2 font-display text-3xl font-medium leading-[1.12] text-balance sm:text-5xl">
            {c.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{c.body}</p>
        </div>
        <div data-reveal data-reveal-delay="0.15" className="clear-both mt-10 flex flex-wrap gap-3">
          <Link
            href="/#start"
            data-magnetic
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-[#0b0716] transition-transform hover:-translate-y-0.5"
          >
            Get your project done <ArrowUpRight aria-hidden="true" className="size-4" />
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
export function RetailCredits({ media }: { media: RetailMedia[] }) {
  const credits = media
    .map((m) => photo(m.photo))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    // One credit per photographer, even when two of their photos appear.
    .filter((p, i, all) => all.findIndex((q) => q.author === p.author) === i);
  if (!credits.length) return null;
  return (
    <p className="theme-dark bg-[#0b0716] px-5 pb-10 text-center text-xs text-faint sm:px-10">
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
