import Link from "next/link";
import { ArrowDown, ArrowLeft, ShieldCheck, Waypoints } from "lucide-react";
import { enterpriseHero as h } from "@/content/enterprise-ai";
import type { PhotoRecord } from "@/lib/photos";
import { Photo } from "@/components/Photo";
import { Logo } from "@/components/Logo";
import { CtaButton } from "@/components/ui/CtaButton";
import { GlassVisual } from "@/components/three/GlassVisual";
import { ORGANIC_PATH } from "./GlassDefs";

export function EnterpriseHero({ photo }: { photo: PhotoRecord | null }) {
  return (
    <section aria-labelledby="ent-hero-title" className="relative isolate overflow-hidden">
      <div className="ent-grid absolute inset-0 -z-20" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(55%_50%_at_78%_30%,rgb(86_50_207/0.35),transparent_70%),radial-gradient(40%_40%_at_8%_90%,rgb(70_110_255/0.18),transparent_70%)]"
      />
      <GlassVisual className="absolute -right-[18%] top-24 -z-10 aspect-square w-[min(82vw,44rem)] opacity-70 lg:-right-[4%] lg:top-20 lg:w-[40rem] lg:opacity-90" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" aria-label="AsNexa Technologies home" className="rounded-lg">
          <Logo tone="light" />
        </Link>
        <nav aria-label="Page" className="flex items-center gap-2">
          <Link
            href="/#services"
            className="lglass hidden min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white/90 transition-colors hover:text-white sm:inline-flex"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All services
          </Link>
          <CtaButton href="/#start" size="sm" tone="light">
            Talk to us
          </CtaButton>
        </nav>
      </header>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8 lg:pb-28 lg:pt-14">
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
              <div className="absolute inset-0 bg-[linear-gradient(150deg,rgb(86_50_207/0.55),rgb(7_11_26/0.35)_55%,rgb(7_11_26/0.8))]" />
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
                stroke="url(#ent-rim)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              <defs>
                <linearGradient id="ent-rim" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
                  <stop offset="0.45" stopColor="#b9a4ff" stopOpacity="0.15" />
                  <stop offset="1" stopColor="#b9a4ff" stopOpacity="0.8" />
                </linearGradient>
              </defs>
            </svg>
            <figcaption className="sr-only">Enterprise systems that AI has to plug into</figcaption>
            <div data-glass data-float className="lglass absolute left-[6%] top-[14%] rounded-2xl px-4 py-3">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Waypoints aria-hidden="true" className="size-4 text-lilac" /> Integrated
              </p>
              <p className="mt-0.5 text-xs text-white/70">ERP · CRM · Warehouse</p>
            </div>
            <div data-glass className="lglass absolute bottom-[12%] right-[4%] rounded-2xl px-4 py-3">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <ShieldCheck aria-hidden="true" className="size-4 text-lilac" /> Audited
              </p>
              <p className="mt-0.5 text-xs text-white/70">Every decision logged</p>
            </div>
          </figure>

          <p
            data-hero-in
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-white/85"
          >
            <span className="size-1.5 rounded-full bg-lilac" aria-hidden="true" />
            {h.eyebrow}
          </p>
          <h1
            id="ent-hero-title"
            data-hero-in
            className="mt-6 font-display text-[2.6rem] font-medium leading-[1.02] tracking-[-0.03em] text-balance sm:text-6xl xl:text-[4.6rem]"
          >
            {h.titleLead} <em className="text-lilac">{h.titleAccent}</em>
          </h1>

          <div data-hero-in className="mt-8">
            <div data-glass className="lglass stat-badge rounded-full">
              <span className="font-display text-5xl font-semibold text-lilac" data-count={h.badge.value} data-suffix={h.badge.suffix}>
                {h.badge.value}
                {h.badge.suffix}
              </span>
              <span className="mt-1 max-w-[9.5rem] text-xs leading-snug text-white/75">{h.badge.label}</span>
            </div>
            <p className="text-lg leading-relaxed text-white/78 sm:text-xl">{h.lead}</p>
          </div>

          <div data-hero-in className="clear-left mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaButton href={h.primaryCta.href} tone="light">
              {h.primaryCta.label}
            </CtaButton>
            <a
              href={h.secondaryCta.href}
              className="lglass inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 font-semibold text-white"
            >
              {h.secondaryCta.label} <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>

          <dl data-hero-in className="mt-10 grid max-w-md grid-cols-2 gap-3">
            {h.stats.map((s) => (
              <div key={s.label} data-glass className="lglass flex flex-col-reverse rounded-2xl p-4">
                <dt className="mt-1 text-sm leading-snug text-white/70">{s.label}</dt>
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
