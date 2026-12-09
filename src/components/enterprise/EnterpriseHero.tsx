import { ArrowDown, ShieldCheck, Waypoints } from "lucide-react";
import { enterpriseHero as h } from "@/content/enterprise-ai";
import type { PhotoRecord } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import { CtaButton } from "@/components/ui/CtaButton";
import { GlassVisual } from "@/components/three/GlassVisual";
import { ORGANIC_PATH } from "./GlassDefs";

export function EnterpriseHero({ photo }: { photo: PhotoRecord | null }) {
  return (
    <section aria-labelledby="ent-hero-title" className="relative isolate overflow-hidden">
      <div className="ent-grid absolute inset-0 -z-20" aria-hidden="true" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-bg-deep/60" />
      <GlassVisual className="absolute -right-[18%] top-24 -z-10 aspect-square w-[min(82vw,44rem)] opacity-70 lg:-right-[4%] lg:top-20 lg:w-[40rem] lg:opacity-90" />

      {/* No page-local header: the site-wide <GlassNav> sits above this hero,
          as it does on every other route. */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 lg:pb-28 lg:pt-16">
        <div className="flow-root">
          <figure className="hero-organic" data-hero-in>
            <div className="hero-organic__clip">
              {photo && (
                <Photo
                  photo={photo}
                  preload
                  sizes="(min-width:1280px) 560px, 44vw"
                  alt="Network cables plugged into a server switch, the kind of infrastructure enterprise AI has to connect to"
                  className="opacity-80 mix-blend-luminosity"
                />
              )}
              <div className="absolute inset-0 bg-scrim" />
            </div>
            <svg
              viewBox="0 0 1 1"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 size-full overflow-visible"
            >
              <path
                d={ORGANIC_PATH}
                fill="none"
                stroke="var(--accent-2-soft)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <figcaption className="sr-only">Enterprise systems that AI has to plug into</figcaption>
            <div data-glass data-float className="lglass absolute left-[6%] top-[14%] rounded-2xl px-4 py-3">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Waypoints aria-hidden="true" className="size-4 text-accent-soft" /> Integrated
              </p>
              <p className="mt-0.5 text-xs text-muted">ERP · CRM · Warehouse</p>
            </div>
            <div data-glass className="lglass absolute bottom-[12%] right-[4%] rounded-2xl px-4 py-3">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <ShieldCheck aria-hidden="true" className="size-4 text-accent-soft" /> Audited
              </p>
              <p className="mt-0.5 text-xs text-muted">Every decision logged</p>
            </div>
          </figure>

          <p
            data-hero-in
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-text/90"
          >
            <span className="size-1.5 rounded-full bg-accent-2" aria-hidden="true" />
            {h.eyebrow}
          </p>
          <h1
            id="ent-hero-title"
            data-hero-in
            className="mt-6 font-display text-[2.6rem] font-medium leading-[1.02] tracking-[-0.03em] text-balance sm:text-6xl xl:text-[4.6rem]"
          >
            {h.titleLead} <em className="text-accent-soft">{h.titleAccent}</em>
          </h1>

          <div data-hero-in className="mt-8">
            <div data-glass className="lglass stat-badge rounded-full">
              <span className="font-display text-5xl font-semibold text-accent-soft" data-count={h.badge.value} data-suffix={h.badge.suffix}>
                {h.badge.value}
                {h.badge.suffix}
              </span>
              <span className="mt-1 max-w-[9.5rem] text-xs leading-snug text-muted">{h.badge.label}</span>
            </div>
            <p className="text-lg leading-relaxed text-muted sm:text-xl">{h.lead}</p>
          </div>

          <div data-hero-in className="clear-left mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaButton href={h.primaryCta.href} tone="light">
              {h.primaryCta.label}
            </CtaButton>
            <a
              href={h.secondaryCta.href}
              className="lglass inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 font-semibold text-text"
            >
              {h.secondaryCta.label} <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>

          <dl data-hero-in className="mt-10 grid max-w-md grid-cols-2 gap-3">
            {h.stats.map((s) => (
              <div key={s.label} data-glass className="lglass flex flex-col-reverse rounded-2xl p-4">
                <dt className="mt-1 text-sm leading-snug text-muted">{s.label}</dt>
                <dd className="font-display text-4xl font-semibold" data-count={s.value}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
