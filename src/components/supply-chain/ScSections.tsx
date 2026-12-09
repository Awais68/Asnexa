import Link from "next/link";
import { ArrowUpRight, Check, CircleCheck, Handshake, Plug, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { photo } from "@/lib/photos";
import {
  scBenefits,
  scCta,
  scIntro,
  scRole,
  scServices,
  scSolutions,
  scStakeholders,
  scWhy,
  type ScMedia,
} from "@/content/pages/supply-chain";
import { ScImage } from "./ScImage";
import { BLOB_INVERT_PATH, BLOB_PATH, s } from "./shapes";

/* Server components. Motion comes from the page's MotionProvider through data
   attributes (data-reveal, data-stagger, data-parallax, data-float), so the
   HTML is complete and visible without JavaScript. */

export function ScIntro() {
  const [before, after] = scIntro.title.split(scIntro.highlight);
  return (
    <section aria-labelledby="sc-intro" className={`relative bg-bg py-24 sm:py-32 ${s.seam}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <SectionHeader
            id="sc-intro"
            eyebrow={scIntro.eyebrow}
            title={
              <>
                {before}
                <span className="text-accent-2">{scIntro.highlight}</span>
                {after}
              </>
            }
          />
          <div data-reveal data-reveal-delay="0.1" className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {scIntro.paragraphs.map((p) => (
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
          <div aria-hidden="true" data-float className={`absolute -inset-3 -translate-x-3 translate-y-3 bg-accent-2/20 ${s.tag}`} />
          <div className={`relative aspect-[5/4] overflow-hidden ${s.tag}`}>
            <div data-parallax="-8" className="absolute inset-[-8%]">
              <ScImage media={scIntro.media} sizes="(min-width:1024px) 42vw, 100vw" />
            </div>
          </div>
          <p aria-hidden="true" data-float className="lglass absolute -bottom-5 left-6 rounded-2xl px-4 py-3 font-mono text-xs text-text">
            <span className="mr-2 inline-block size-2 rounded-full bg-[var(--sc)]" />
            Stock · Orders · Shipments
          </p>
        </div>
      </div>
    </section>
  );
}

/** Technique 5: the statement wraps an organic blob. shape-outside reads the
    external SVG; the overlay is clipped by the INVERTED path (rectangle minus
    blob), so it paints the band colour around the blob and the photo shows
    only through it. lg screens only; the figures below are plain cards. */
export function ScRole() {
  const r = scRole;
  return (
    <section aria-labelledby="sc-role" className="theme-dark relative isolate overflow-hidden bg-[#07121f] py-24 text-text sm:py-32">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="sc-blob-invert" clipPathUnits="objectBoundingBox">
            <path d={BLOB_INVERT_PATH} clipRule="evenodd" />
          </clipPath>
        </defs>
      </svg>
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-50" />
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div data-reveal>
          <div aria-hidden="true" className={s.blob}>
            <ScImage media={r.blob} sizes="208px" />
            <div data-blob="invert" />
            <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <path d={BLOB_PATH} fill="none" stroke="#5ef2c0" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <p className="font-mono text-eyebrow font-medium uppercase text-[var(--sc)]">{r.eyebrow}</p>
          <h2 id="sc-role" className="mt-4 font-display text-4xl font-medium leading-[1.1] text-balance sm:text-5xl">
            {r.statement}
          </h2>
        </div>
        {/* Body copy clears the blob: only the eyebrow and statement wrap it. */}
        <p data-reveal className="clear-both max-w-2xl pt-6 text-lg leading-relaxed text-muted">
          {r.body}
        </p>

        <dl data-stagger className="mt-14 grid gap-5 sm:grid-cols-3">
          {r.figures.map((f) => (
            <div key={f.label} data-stagger-item data-glass className={`lglass flex flex-col p-7 ${s.notch}`}>
              <dt className="order-2 mt-2 text-sm leading-relaxed text-muted">{f.label}</dt>
              <dd className="font-display text-5xl font-medium text-[var(--sc)]">{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-xs text-faint">
          Source:{" "}
          <a href={r.source.href} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-text">
            {r.source.label}
          </a>
          . Ranges from published research, not a promise of results.
        </p>
      </div>
    </section>
  );
}

/** Eleven solutions in a two-column grid of glass cards with numbered tags. */
export function ScSolutions() {
  return (
    <section id="solutions" aria-labelledby="sc-solutions" className="scroll-mt-24 bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="sc-solutions" eyebrow={scSolutions.eyebrow} title={scSolutions.title} intro={scSolutions.lead} />
        <ol data-stagger className="mt-16 grid gap-6 md:grid-cols-2">
          {scSolutions.items.map((it, i) => {
            const last = i === scSolutions.items.length - 1;
            return (
              <li
                key={it.title}
                data-stagger-item
                data-glass
                className={`lglass glass-distort group flex flex-col overflow-hidden rounded-glass ${s.notch} ${last ? "md:col-span-2 md:grid md:grid-cols-[1.3fr_1fr]" : ""}`}
              >
                <div className={`relative overflow-hidden ${last ? "aspect-[16/10] md:aspect-auto md:min-h-[22rem]" : "aspect-[16/10]"}`}>
                  <ScImage
                    media={it.media}
                    sizes={last ? "(min-width:768px) 55vw, 100vw" : "(min-width:768px) 45vw, 100vw"}
                    className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                  />
                  <span className="lglass absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-xs text-text">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-xl font-medium text-text sm:text-2xl">{it.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{it.body}</p>
                  <Link href="/#start" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent-2 hover:underline">
                    Contact us <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only"> about {it.title}</span>
                  </Link>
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
    so the photo shows only through the arrow and the copy sits inside it. */
export function ScMidCta() {
  const c = scCta.mid;
  return (
    <section aria-labelledby="sc-mid-cta" className="theme-dark relative isolate overflow-hidden bg-[var(--sc-night)] text-text">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-parallax="-6" className="absolute inset-[-10%]">
            <ScImage media={c.media} sizes="100vw" />
          </div>
          <div className="absolute inset-0 bg-[#04121c]/75" />
        </div>
        <div aria-hidden="true" className={s.cut} />
        <svg aria-hidden="true" className={s.cutEdge} viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points="3,12 70,12 82,50 70,88 3,88 12,50" fill="none" stroke="#5ef2c0" strokeOpacity="0.75" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="relative grid min-h-[30rem] items-center gap-8 px-10 py-20 sm:px-16 md:grid-cols-[minmax(0,0.66fr)_minmax(0,0.34fr)] md:pl-[16%] md:pr-[6%]">
          <div data-reveal className="max-w-xl">
            <p className="lglass inline-flex rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[var(--sc)]">{c.eyebrow}</p>
            <h2 id="sc-mid-cta" className="mt-5 font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-5 leading-relaxed text-muted">{c.body}</p>
          </div>
          <div data-reveal data-reveal-delay="0.15" className="md:justify-self-end">
            <Link
              href="/#start"
              data-magnetic
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[var(--sc)] px-7 font-semibold text-[var(--sc-ink)] transition-transform hover:-translate-y-0.5"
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
export function ScServices() {
  return (
    <section aria-labelledby="sc-services" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="sc-services" eyebrow={scServices.eyebrow} title={scServices.title} intro={scServices.lead} />
        <ol className="mt-16 space-y-16 sm:space-y-24">
          {scServices.items.map((it, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={it.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div data-reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <div className={`relative aspect-[16/11] overflow-hidden rounded-[1.75rem] ${s.tag}`}>
                    <div data-parallax={flip ? "6" : "-6"} className="absolute inset-[-8%]">
                      <ScImage media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
                    </div>
                  </div>
                  <span aria-hidden="true" data-float className={`lglass absolute -bottom-5 ${flip ? "-left-3" : "-right-3"} rounded-2xl px-4 py-3 font-mono text-xs text-text`}>
                    <span className="mr-2 inline-block size-2 rounded-sm bg-[var(--sc)]" />
                    Service {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div data-reveal data-reveal-delay="0.1">
                  <p className="font-mono text-sm text-accent-2">{String(i + 1).padStart(2, "0")}</p>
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

export function ScStakeholders() {
  return (
    <section aria-labelledby="sc-who" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="sc-who" eyebrow={scStakeholders.eyebrow} title={scStakeholders.title} />
        <ul data-stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {scStakeholders.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              className={`theme-dark group relative isolate flex aspect-[4/5] items-end overflow-hidden p-6 text-text ${s.tag} ${i === 1 ? "md:translate-y-8" : ""}`}
            >
              <div aria-hidden="true" className="absolute inset-0 -z-10 transition-transform duration-700 group-hover:scale-105">
                <ScImage media={it.media} sizes="(min-width:768px) 32vw, 100vw" />
              </div>
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#050b14] via-[#050b14]/40 to-transparent" />
              <h3 className="font-display text-xl font-medium">{it.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Technique 1: a circular photo floated with shape-outside: circle(50%) and
    shape-margin: 10px, so the band's short statement wraps its curve. */
export function ScBenefits() {
  const b = scBenefits;
  return (
    <section aria-labelledby="sc-benefits" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="sc-benefits" eyebrow={b.eyebrow} title={b.title} />

        <div data-reveal className={`theme-dark relative isolate mt-14 overflow-hidden rounded-[2rem] bg-[#07121f] p-8 text-text sm:p-12 ${s.tag}`}>
          <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-50" />
          <div aria-hidden="true" className={s.circle}>
            <ScImage media={b.band.media} sizes="200px" />
            <span className="absolute inset-0 rounded-full ring-2 ring-inset ring-[var(--sc)]/70" />
          </div>
          <p className="font-display text-3xl font-medium leading-[1.15] sm:text-4xl">{b.band.title}</p>
          <p className="mt-4 text-lg leading-relaxed text-muted">{b.band.body}</p>
          <div className="clear-both" />
        </div>

        <ul data-stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {b.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              data-glass
              className={`lglass glass-distort relative overflow-hidden p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 ${s.notch}`}
            >
              <span aria-hidden="true" className={`absolute inset-x-7 top-0 h-[2px] ${s.conveyor}`} />
              <span className="font-mono text-sm text-accent-2">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-xl font-medium text-text">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Strategy consultation with the analytics screen in a tilted glass frame. */
export function ScConsult({ media }: { media: ScMedia }) {
  const c = scCta.consult;
  return (
    <section aria-labelledby="sc-consult" className="theme-dark relative isolate overflow-hidden bg-[#0a1f2b] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-[30rem] rounded-full bg-[var(--sc)]/15 blur-[120px]" />
      <div aria-hidden="true" className="absolute -bottom-32 left-10 -z-10 size-[24rem] rounded-full bg-accent/15 blur-[120px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-2">
        <div data-reveal>
          <h2 id="sc-consult" className="font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl">
            {c.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{c.body}</p>
          <Link
            href="/#start"
            data-magnetic
            className="mt-8 inline-flex min-h-13 items-center gap-2 rounded-full bg-[var(--sc)] px-7 font-semibold text-[var(--sc-ink)] transition-transform hover:-translate-y-0.5"
          >
            Request a consultation <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div data-reveal data-reveal-delay="0.1" className="relative [perspective:1200px]">
          <div data-float className="lglass rounded-[1.75rem] p-2.5 [transform:rotateY(-8deg)_rotateX(4deg)]">
            <div className="relative aspect-[1586/992] overflow-hidden rounded-[1.25rem]">
              <ScImage media={media} sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
          </div>
          <span aria-hidden="true" className="lglass absolute -left-4 bottom-10 rounded-2xl px-4 py-3 font-mono text-xs">
            <span className="mr-2 inline-block size-2 rounded-full bg-[var(--sc)]" />
            Auto-reconciled
          </span>
        </div>
      </div>
    </section>
  );
}

const WHY_ICONS = [ShieldCheck, Plug, Handshake];

export function ScWhy() {
  return (
    <section aria-labelledby="sc-why" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="sc-why" eyebrow={scWhy.eyebrow} title={scWhy.title} />
        <ul data-stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {scWhy.items.map((it, i) => {
            const Icon = WHY_ICONS[i];
            return (
              <li key={it.title} data-stagger-item data-glass className={`lglass glass-distort p-8 ${s.tag}`}>
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent-2/10 text-accent-2">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <p className="mt-6 font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-display text-xl font-medium text-text">{it.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{it.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Technique 4: two floats (left and right) with slanted shape-outside
    polygons form a funnel, so the closing statement fills the space between
    them like shape-inside. lg screens only; plain centred text below. */
export function ScFinalCta() {
  const c = scCta.final;
  return (
    <section aria-labelledby="sc-final" className="theme-dark relative isolate overflow-hidden bg-[var(--sc-night)] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25">
        <ScImage media={c.media} sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[var(--sc-night)]/80" />
      <div className="mx-auto max-w-5xl px-5 sm:px-10">
        <div data-reveal className="text-center">
          <span aria-hidden="true" className={s.funnelL} />
          <span aria-hidden="true" className={s.funnelR} />
          <h2 id="sc-final" className="pt-2 font-display text-3xl font-medium leading-[1.12] text-balance sm:text-5xl">
            {c.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{c.body}</p>
        </div>
        <div data-reveal data-reveal-delay="0.15" className="clear-both mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/#start"
            data-magnetic
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-[var(--sc-night)] transition-transform hover:-translate-y-0.5"
          >
            Contact our team <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/#industries" className="lglass inline-flex min-h-13 items-center gap-2 rounded-full px-7 font-semibold text-text">
            <Check aria-hidden="true" className="size-4 text-[var(--sc)]" /> Other industries
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Unsplash credits for every synced photo the page shows. */
export function ScCredits({ media }: { media: ScMedia[] }) {
  const credits = media
    .map((m) => ("photo" in m ? photo(m.photo) : undefined))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p, i, all) => all.findIndex((q) => q.author === p.author) === i);
  if (!credits.length) return null;
  return (
    <p className="theme-dark bg-[var(--sc-night)] px-5 pb-10 text-center text-xs text-faint sm:px-10">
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
