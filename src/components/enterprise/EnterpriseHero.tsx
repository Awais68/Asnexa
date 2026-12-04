import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { enterpriseHero as h } from "@/content/enterprise-ai";
import { Logo } from "@/components/Logo";
import { CtaButton } from "@/components/ui/CtaButton";
import { HeroSection } from "@/components/archetypes";
import { pageHeroes } from "@/content/hero";
import type { HeroContent } from "@/components/archetypes/types";

/** This landing page's copy, handed to the shared hero system. */
const hero: HeroContent = {
  eyebrow: h.eyebrow,
  titleLines: [h.titleLead],
  accentLine: h.titleAccent,
  lead: h.lead,
  primary: { label: h.primaryCta.label, href: h.primaryCta.href },
  secondary: { label: h.secondaryCta.label, href: h.secondaryCta.href },
  media: pageHeroes.enterpriseAi,
};

/**
 * The enterprise AI landing page's opening: its own header and nav (this page
 * does not use the site header), then the shared carousel hero, then the stat
 * row that used to float inside the bespoke hero.
 */
export function EnterpriseHero() {
  return (
    <section aria-labelledby="ent-hero-title" className="relative isolate overflow-hidden">
      <div className="ent-grid absolute inset-0 -z-20" aria-hidden="true" />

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

      <HeroSection hero={hero} shape="arch" headingId="ent-hero-title" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8">
        <div data-glass className="lglass stat-badge mb-6 inline-flex rounded-full">
          <span
            className="font-display text-5xl font-semibold text-lilac"
            data-count={h.badge.value}
            data-suffix={h.badge.suffix}
          >
            {h.badge.value}
            {h.badge.suffix}
          </span>
          <span className="mt-1 max-w-[9.5rem] text-xs leading-snug text-white/75">{h.badge.label}</span>
        </div>

        <dl data-reveal className="grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {h.stats.map((st) => (
            <div key={st.label} data-glass className="lglass flex flex-col-reverse rounded-2xl p-4">
              <dt className="mt-1 text-sm leading-snug text-white/70">{st.label}</dt>
              <dd className="font-display text-4xl font-semibold" data-count={st.value}>
                {st.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
