import Link from "next/link";
import { ArrowUpRight, Check, CircleCheck } from "lucide-react";
import { SectionHeader } from "@/components/kit";
import { photo } from "@/lib/photos";
import { eduBenefits, eduCta, eduIntro, eduServices, type EduMedia } from "@/content/pages/education";
import { EduImage } from "./EduImage";
import { BLOB_PATH, s } from "./shapes";

/* Server components. Motion comes from the page's MotionProvider through data
   attributes (data-reveal, data-stagger, data-parallax, data-float), so the
   HTML is complete and visible without JavaScript. */

export function EduIntro() {
  const [before, after] = eduIntro.title.split(eduIntro.highlight);
  return (
    <section aria-labelledby="ed-intro" className={`relative bg-bg py-24 sm:py-32 ${s.ruled}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <SectionHeader
            id="ed-intro"
            eyebrow={eduIntro.eyebrow}
            title={
              <>
                {before}
                <span className="text-[#5b3fd6] dark:text-[#c4a7ff]">{eduIntro.highlight}</span>
                {after}
              </>
            }
          />
          <div data-reveal data-reveal-delay="0.1" className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {eduIntro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <Link
            data-reveal
            data-reveal-delay="0.2"
            href="/#start"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#160b38] px-6 font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-[#c4a7ff] dark:text-[#160b38]"
          >
            Let&apos;s work together <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        {/* An arched window with an offset mint "page" behind it. */}
        <div data-reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden="true" data-float className={`absolute inset-0 translate-x-4 translate-y-4 bg-[#7cf5c8]/40 ${s.arch}`} />
          <div className={`relative aspect-[4/5] overflow-hidden ${s.arch}`}>
            <div data-parallax="-8" className="absolute inset-[-8%]">
              <EduImage media={eduIntro.media} sizes="(min-width:1024px) 40vw, 100vw" />
            </div>
          </div>
          <span aria-hidden="true" data-float className="lglass absolute -left-3 bottom-10 rounded-2xl px-4 py-3 font-mono text-xs text-text">
            <span className="mr-2 inline-block size-2 rounded-full bg-[#7cf5c8]" />
            Works offline · syncs later
          </span>
        </div>
      </div>
    </section>
  );
}

/** Five services as alternating rows: photo on one side, copy and a checklist on the other. */
export function EduServices() {
  return (
    <section id="edu-services" aria-labelledby="ed-services" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="ed-services" eyebrow={eduServices.eyebrow} title={eduServices.title} intro={eduServices.lead} />
        <ol className="mt-16 space-y-16 sm:space-y-24">
          {eduServices.items.map((it, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={it.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div data-reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <div className={`relative aspect-[16/11] overflow-hidden rounded-[1.75rem] ${s.fold}`}>
                    <div data-parallax={flip ? "6" : "-6"} className="absolute inset-[-8%]">
                      <EduImage media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    data-float
                    className={`lglass absolute -bottom-5 ${flip ? "-left-3" : "-right-3"} rounded-2xl px-4 py-3 font-mono text-xs text-text`}
                  >
                    <span className="mr-2 inline-block size-2 rounded-full bg-[#8f6bff]" />
                    Service {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div data-reveal data-reveal-delay="0.1">
                  <p className="font-mono text-sm text-[#5b3fd6] dark:text-[#c4a7ff]">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-text sm:text-4xl">{it.title}</h3>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{it.body}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {it.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-text">
                        <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#5b3fd6] dark:text-[#7cf5c8]" />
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

export function EduBenefits() {
  return (
    <section aria-labelledby="ed-benefits" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <SectionHeader id="ed-benefits" eyebrow={eduBenefits.eyebrow} title={eduBenefits.title} />
        <ul data-stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {eduBenefits.items.map((it, i) => (
            <li
              key={it.title}
              data-stagger-item
              data-glass
              className={`lglass glass-distort relative overflow-hidden p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 ${s.fold}`}
            >
              <span aria-hidden="true" className="absolute inset-x-7 top-0 h-[2px] bg-[#8f6bff]" />
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-[#8f6bff]/12 font-mono text-sm text-[#5b3fd6] dark:text-[#c4a7ff]">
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

/** Technique 3: the frame is the inverted shape (rectangle minus an open
    book), so the chalkboard photo only shows through the book and the copy
    sits inside it. */
export function EduMidCta() {
  const c = eduCta.mid;
  return (
    <section aria-labelledby="ed-mid-cta" className="theme-dark relative isolate overflow-hidden bg-[#070818] text-text">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-parallax="-6" className="absolute inset-[-10%]">
            <EduImage media={c.media} sizes="100vw" />
          </div>
          <div className="absolute inset-0 bg-scrim-strong" />
        </div>
        <div aria-hidden="true" className={s.invertFrame} />
        <svg aria-hidden="true" className={s.invertEdge} viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon
            points="6,16 28,10 50,18 72,10 94,16 94,90 72,84 50,92 28,84 6,90"
            fill="none"
            stroke="#c4a7ff"
            strokeOpacity="0.75"
            strokeWidth="0.15"
            vectorEffect="non-scaling-stroke"
          />
          <line x1="50" y1="18" x2="50" y2="92" stroke="#c4a7ff" strokeOpacity="0.35" strokeWidth="0.12" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="relative mx-auto flex min-h-[32rem] max-w-3xl flex-col items-center justify-center px-10 py-24 text-center">
          <div data-reveal>
            <p className="lglass inline-flex rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#7cf5c8]">{c.eyebrow}</p>
            <h2 id="ed-mid-cta" className="mt-5 font-display text-4xl font-medium leading-[1.08] text-balance sm:text-5xl">
              {c.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">{c.body}</p>
          </div>
          <div data-reveal data-reveal-delay="0.15" className="mt-8">
            <Link
              href="/#start"
              data-magnetic
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[#7cf5c8] px-7 font-semibold text-[#03231a] transition-transform hover:-translate-y-0.5"
            >
              Get in touch now <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Technique 5: an organic blob. shape-outside reads the external SVG,
    clip-path uses the inline clipPath below, same path, so the closing
    statement wraps exactly what you see. lg screens only. */
export function EduFinalCta() {
  const c = eduCta.final;
  return (
    <section aria-labelledby="ed-final" className="theme-dark relative isolate overflow-hidden bg-[#070818] py-24 text-text sm:py-32">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="ed-blob-clip" clipPathUnits="objectBoundingBox">
            <path d={BLOB_PATH} />
          </clipPath>
        </defs>
      </svg>
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25">
        <EduImage media={c.media} sizes="100vw" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#070818]/80" />
      <div className="mx-auto max-w-4xl px-5 sm:px-10">
        <div data-reveal>
          <div aria-hidden="true" data-float className={s.blob}>
            <div className={s.blobInner}>
              <EduImage media={c.inset} sizes="256px" />
            </div>
          </div>
          <h2 id="ed-final" className="pt-4 font-display text-4xl font-medium leading-[1.08] text-balance sm:text-6xl">
            {c.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{c.body}</p>
        </div>
        <div data-reveal data-reveal-delay="0.15" className="clear-both mt-10 flex flex-wrap gap-3">
          <Link
            href="/#start"
            data-magnetic
            className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-7 font-semibold text-[#070818] transition-transform hover:-translate-y-0.5"
          >
            Get your project done <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <Link href="/#industries" className="lglass inline-flex min-h-13 items-center gap-2 rounded-full px-7 font-semibold text-text">
            <Check aria-hidden="true" className="size-4 text-[#7cf5c8]" /> Other industries
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Unsplash credits for every synced photo the page shows (local files need none). */
export function EduCredits({ media }: { media: EduMedia[] }) {
  const credits = media
    .flatMap((m) => ("photo" in m ? [photo(m.photo)] : []))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .filter((p, i, all) => all.findIndex((q) => q.author === p.author) === i);
  if (!credits.length) return null;
  return (
    <p className="theme-dark bg-[#070818] px-5 pb-10 text-center text-xs text-faint sm:px-10">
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
