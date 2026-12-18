import Link from "next/link";
import { ArrowUpRight, Check, CircleCheck, Layers, ShieldCheck, Target } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { photo } from "@/lib/photos";
import {
  insuranceBand,
  insuranceBenefits,
  insuranceCta,
  insuranceIntro,
  insurancePillars,
  insuranceRoles,
  insuranceServices,
  insuranceSolutions,
  type InsuranceMedia,
} from "@/content/pages/insurance";
import { InsuranceImage } from "./InsuranceImage";
import { COVER_INVERTED, COVER_PATH, s } from "./shapes";

/* Server components. Motion comes from the page's MotionProvider through data
   attributes (data-reveal, data-stagger, data-parallax, data-float, data-glass),
   so the HTML is complete and visible without JavaScript. */

export function InsuranceIntro() {
  const [before, after] = insuranceIntro.title.split(insuranceIntro.highlight);
  return (
    <section aria-labelledby="in-intro" className={`relative bg-bg-deep py-24 sm:py-32 ${s.seamTop}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-2">
        <div>
          <SectionHeader
            id="in-intro"
            eyebrow={insuranceIntro.eyebrow}
            title={
              <>
                {before}
                <span className="text-accent-2-text">{insuranceIntro.highlight}</span>
                {after}
              </>
            }
          />
          <div data-reveal data-reveal-delay="0.1" className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {insuranceIntro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <Link
            data-reveal
            data-reveal-delay="0.2"
            href="/contact"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-2 px-6 font-semibold text-on-accent shadow-[var(--shadow-accent)] transition-transform hover:-translate-y-0.5"
          >
            Book a free tech consultation <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div data-reveal className="relative">
          <div aria-hidden="true" data-float className={`absolute -inset-3 translate-x-4 translate-y-3 bg-gradient-to-br from-[#9aa8ff]/35 to-[#5ef2c2]/25 ${s.facet}`} />
          <div className={`relative aspect-[5/4] overflow-hidden ${s.facet}`}>
            <div data-parallax="-8" className="absolute inset-[-8%]">
              <InsuranceImage media={insuranceIntro.media} sizes="(min-width:1024px) 45vw, 100vw" />
            </div>
          </div>
          <p data-float className="lglass absolute -bottom-6 left-6 flex items-center gap-2 rounded-2xl px-4 py-3 font-mono text-xs text-text">
            <ShieldCheck aria-hidden="true" className="size-4 text-[#5ef2c2]" /> Reason attached to every decision
          </p>
        </div>
      </div>
    </section>
  );
}

/** Eight solutions as paired rows: photo and copy alternate sides per row. */
export function InsuranceSolutions() {
  return (
    <section id="solutions" aria-labelledby="in-solutions" className="scroll-mt-24 bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="in-solutions" eyebrow={insuranceSolutions.eyebrow} title={insuranceSolutions.title} intro={insuranceSolutions.lead} />
        <ol data-stagger className="mt-16 grid gap-5 lg:grid-cols-2">
          {insuranceSolutions.items.map((it, i) => {
            const flip = i % 2 === 1;
            return (
              <li
                key={it.title}
                data-stagger-item
                data-glass
                className={`lglass glass-distort group grid overflow-hidden rounded-glass sm:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] ${s.notch}`}
              >
                <div className={`relative min-h-52 overflow-hidden ${flip ? "sm:order-2" : ""}`}>
                  <InsuranceImage
                    media={it.media}
                    sizes="(min-width:1024px) 20vw, (min-width:640px) 40vw, 100vw"
                    className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.07]"
                  />
                </div>
                <div className="flex flex-col p-6">
                  <p className="font-mono text-xs text-accent-2-text">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-xl font-medium text-text">{it.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{it.body}</p>
                  <p className="mt-auto pt-5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent-2-text">{it.tag}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** A frosted CTA card over a photo, with a shield-cut inset (decorative). */
export function InsuranceMidCta() {
  const c = insuranceCta.mid;
  return (
    <section aria-labelledby="in-mid-cta" className="theme-dark relative isolate overflow-hidden bg-[#070b1c] py-20 text-text sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-parallax="-6" className="absolute inset-[-10%]">
          <InsuranceImage media={c.media} sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-[#0b1340]/75" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div data-reveal data-glass className="lglass glass-distort grid items-center gap-10 rounded-[2rem] p-8 sm:p-12 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#5ef2c2]">{c.eyebrow}</p>
            <h2 id="in-mid-cta" className="mt-4 font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl">
              {c.title}
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-muted">{c.body}</p>
            <Link
              href="/contact"
              data-magnetic
              className="mt-8 inline-flex min-h-13 items-center gap-2 rounded-full bg-[#9aa8ff] px-7 font-semibold text-[#0b1033] transition-transform hover:-translate-y-0.5"
            >
              Get in touch <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div aria-hidden="true" data-float className="relative mx-auto aspect-[4/3] w-full max-w-md">
            <div className="absolute inset-0 bg-gradient-to-br from-[#9aa8ff] to-[#5ef2c2] [clip-path:polygon(0_0,100%_0,100%_62%,50%_100%,0_62%)]" />
            <div className="absolute inset-[3px] overflow-hidden [clip-path:polygon(0_0,100%_0,100%_62%,50%_100%,0_62%)]">
              <InsuranceImage media={c.inset} sizes="(min-width:768px) 28rem, 90vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Four services as alternating rows: photo on one side, copy on the other. */
export function InsuranceServices() {
  return (
    <section aria-labelledby="in-services" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="in-services" eyebrow={insuranceServices.eyebrow} title={insuranceServices.title} intro={insuranceServices.lead} />
        <ol className="mt-16 space-y-16 sm:space-y-24">
          {insuranceServices.items.map((it, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={it.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div data-reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <div className={`relative aspect-[16/11] overflow-hidden rounded-[1.75rem] ${s.facet}`}>
                    <div data-parallax={flip ? "6" : "-6"} className="absolute inset-[-8%]">
                      <InsuranceImage media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
                    </div>
                    {i === 3 && <span aria-hidden="true" className={s.scan} />}
                  </div>
                  <span
                    aria-hidden="true"
                    data-float
                    className={`lglass absolute -bottom-5 ${flip ? "-left-3" : "-right-3"} rounded-2xl px-4 py-3 font-mono text-xs text-text`}
                  >
                    <span className="mr-2 inline-block size-2 rounded-full bg-[#5ef2c2]" />
                    Service {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div data-reveal data-reveal-delay="0.1">
                  <h3 className="font-display text-3xl font-medium leading-tight text-text sm:text-4xl">{it.title}</h3>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{it.body}</p>
                  <ul className="mt-6 space-y-3">
                    {it.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-text">
                        <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-2-text" />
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

/** Technique 1: a circular photo floated right with shape-outside:
    circle(50%), so the band's short statement wraps its curve. */
export function InsuranceBand() {
  const b = insuranceBand;
  return (
    <section aria-labelledby="in-band" className="theme-dark relative isolate overflow-hidden bg-[#0a0f2a] py-24 text-text sm:py-28">
      <div aria-hidden="true" className="ent-grid absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="absolute -right-24 top-1/2 -z-10 size-[28rem] -translate-y-1/2 rounded-full bg-[#5ef2c2]/10 blur-[110px]" />
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div data-reveal>
          <div aria-hidden="true" className={s.circle}>
            <InsuranceImage media={b.media} sizes="240px" />
            <span className="absolute inset-0 rounded-full ring-2 ring-inset ring-[#5ef2c2]/70" />
          </div>
          <p className="font-mono text-eyebrow font-medium uppercase text-[#5ef2c2]">{b.eyebrow}</p>
          <h2 id="in-band" className="mt-4 font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl lg:text-6xl">
            {b.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{b.body}</p>
        </div>
        <div className="clear-both" />
      </div>
    </section>
  );
}

/** Roles as arch-topped portrait cards. */
export function InsuranceRoles() {
  return (
    <section aria-labelledby="in-roles" className="bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="in-roles" eyebrow={insuranceRoles.eyebrow} title={insuranceRoles.title} />
        <ul data-stagger className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {insuranceRoles.items.map((it) => (
            <li
              key={it.title}
              data-stagger-item
              className={`group relative isolate aspect-[4/5] overflow-hidden bg-surface shadow-[var(--shadow-glass)] ${s.arch}`}
            >
              <div aria-hidden="true" className="absolute inset-0 -z-10">
                <InsuranceImage
                  media={it.media}
                  sizes="(min-width:1024px) 30vw, 50vw"
                  className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                />
              </div>
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#070b1c] via-[#070b1c]/30 to-transparent" />
              <h3 className="absolute inset-x-0 bottom-0 p-5 font-display text-lg font-medium text-white sm:text-xl">{it.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function InsuranceBenefits() {
  return (
    <section aria-labelledby="in-benefits" className="bg-bg-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="in-benefits" eyebrow={insuranceBenefits.eyebrow} title={insuranceBenefits.title} />
        <ul data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {insuranceBenefits.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              data-glass
              className={`lglass glass-distort relative overflow-hidden p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 ${s.notch}`}
            >
              <span aria-hidden="true" className="absolute inset-x-7 top-0 h-[2px] bg-gradient-to-r from-[#9aa8ff] to-[#5ef2c2]" />
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-2/10 font-mono text-sm text-accent-2-text">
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

/** Technique 4: two shaped floats (left and right) so the short statement
    fills the space between them like shape-inside. The paragraphs below sit
    in an ordinary column after a clear. */
export function InsuranceRoadmap() {
  const r = insuranceCta.roadmap;
  return (
    <section aria-labelledby="in-roadmap" className="relative isolate overflow-hidden bg-surface py-24 sm:py-32">
      <div aria-hidden="true" className="absolute -left-20 top-10 -z-10 size-[24rem] rounded-full bg-[#9aa8ff]/15 blur-[100px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div data-reveal>
          <p className="font-mono text-eyebrow font-medium uppercase text-accent-2-text">{r.eyebrow}</p>
          <h2 id="in-roadmap" className="mt-4 font-display text-4xl font-medium leading-[1.08] text-text sm:text-5xl">
            {r.title}
          </h2>
          <div className="mt-8">
            <span aria-hidden="true" className={s.wingL} />
            <span aria-hidden="true" className={s.wingR} />
            <p className="font-display text-2xl font-medium leading-snug text-text lg:pt-6 lg:text-center">{r.statement}</p>
            <div className="clear-both" />
          </div>
          <div className="mt-8 max-w-2xl space-y-4 leading-relaxed text-muted">
            {r.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-2 px-6 font-semibold text-on-accent shadow-[var(--shadow-accent)] transition-transform hover:-translate-y-0.5"
          >
            Hire insurance software developers <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div data-reveal data-reveal-delay="0.1" className="relative">
          <div className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] ${s.facet}`}>
            <div data-parallax="-6" className="absolute inset-[-8%]">
              <InsuranceImage media={r.media} sizes="(min-width:1024px) 38vw, 100vw" />
            </div>
          </div>
          <ul data-float className="lglass absolute -left-4 bottom-8 space-y-2 rounded-2xl px-5 py-4 text-sm text-text">
            {["Sequenced plan", "Cost range", "What stays human"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-accent-2-text" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const PILLAR_ICONS = [Target, Layers, ShieldCheck];

export function InsurancePillars() {
  return (
    <section aria-labelledby="in-pillars" className="theme-dark relative isolate overflow-hidden bg-[#070b1c] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 size-[40rem] -translate-x-1/2 rounded-full bg-[#5ef2c2]/8 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="in-pillars" eyebrow={insurancePillars.eyebrow} title={insurancePillars.title} />
        <ul data-stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {insurancePillars.items.map((it, i) => {
            const Icon = PILLAR_ICONS[i];
            return (
              <li key={it.title} data-stagger-item data-glass className="lglass glass-distort rounded-[1.5rem] p-7">
                <span className="flex size-11 items-center justify-center rounded-full border border-[#5ef2c2]/40 text-[#5ef2c2]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <p className="mt-5 font-mono text-xs text-[#9aa8ff]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-display text-xl font-medium">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{it.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Technique 5: shape-outside reads the external cover-blob.svg; an inline
    clipPath with the INVERTED path paints a soft coloured surround, and the
    photo fills the blob itself through the matching (non-inverted) clipPath.
    The heading wraps the organic outline. lg screens only. */
export function InsuranceFinalCta() {
  const c = insuranceCta.final;
  return (
    <section aria-labelledby="in-final" className="theme-dark relative isolate overflow-hidden bg-[#070b1c] py-24 text-text sm:py-32">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="in-cover-clip" clipPathUnits="objectBoundingBox">
            <path d={COVER_PATH} />
          </clipPath>
          <clipPath id="in-cover-inverted" clipPathUnits="objectBoundingBox">
            <path d={COVER_INVERTED} clipRule="evenodd" />
          </clipPath>
        </defs>
      </svg>
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25">
        <InsuranceImage media={c.media} sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#070b1c]/90 to-[#070b1c]/70" />
      <div className="mx-auto max-w-4xl px-5 sm:px-10">
        <div data-reveal>
          <div aria-hidden="true" className={s.cover}>
            <div className={s.coverInner}>
              <InsuranceImage media={c.inset} sizes="160px" />
            </div>
          </div>
          <h2 id="in-final" className="pt-4 font-display text-4xl font-medium leading-[1.08] text-balance sm:text-6xl">
            {c.title}
          </h2>
          <p className="clear-both pt-5 text-lg leading-relaxed text-muted">{c.body}</p>
        </div>
        <div data-reveal data-reveal-delay="0.15" className="clear-both mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact"
            data-magnetic
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-[#070b1c] transition-transform hover:-translate-y-0.5"
          >
            Get your project started <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/#industries" className="lglass inline-flex min-h-13 items-center gap-2 rounded-full px-7 font-semibold text-text">
            <Check aria-hidden="true" className="size-4 text-[#5ef2c2]" /> Other industries
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Unsplash credits for every synced photo the page shows. */
export function InsuranceCredits({ media }: { media: InsuranceMedia[] }) {
  const credits = media
    .map((m) => ("photo" in m ? photo(m.photo) : undefined))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p, i, all) => all.findIndex((q) => q.author === p.author) === i);
  if (!credits.length) return null;
  return (
    <p className="theme-dark bg-[#070b1c] px-5 pb-10 text-center text-xs text-faint sm:px-10">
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
