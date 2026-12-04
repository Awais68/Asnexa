import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/content/site";
import {
  CTABand,
  Faq,
  FaqJsonLd,
  GlassCard,
  GlassNav,
  KitImage,
  LogoStrip,
  MotionProvider,
  Section,
  SectionHeader,
  SiteFooter,
  StatsStrip,
  SvgDefs,
  Testimonials,
  Timeline,
} from "@/components/kit";
import { icon } from "@/components/kit/icons";
import { ArchetypeC, ArchetypeD } from "@/components/archetypes";
import { Demo } from "@/components/sections/Demo";
import { Orbit } from "@/components/sections/Orbit";
import { orbitServices, orbitIndustries } from "@/content/orbit";
import { Roi } from "@/components/sections/Roi";
import { HashOpener } from "@/components/HashOpener";
import { PhotoCredit } from "@/components/Photo";
import { photo } from "@/lib/photos";
import {
  homeCta,
  homeFaqs,
  homeHero,
  homeStats,
  industryRail,
  orbitLabels,
  platformLogos,
  principle,
  processPhases,
  serviceTiles,
  testimonials,
} from "@/content/pages/home";

const title = "AsNexa Technologies | Applied AI, Voice Agents & Automation Studio";

export const metadata: Metadata = {
  title,
  description: company.description,
  alternates: company.siteUrl ? { canonical: "/" } : undefined,
  openGraph: { title, description: company.description },
};

/** Organization structured data: verified fields only, nothing invented. */
function OrganizationJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.description,
    areaServed: "Worldwide",
  };
  if (company.siteUrl) {
    data.url = company.siteUrl;
    data.logo = `${company.siteUrl}/brand/asnexa-mark-256.png`;
  }
  if (company.sameAs.length) data.sameAs = company.sameAs;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Unsplash attribution for the clipped principle figure, which cannot carry
 *  its own overlay credit without the polygon cutting it in half. */
function PrincipleCredit() {
  const record = photo(principle.figure.photoKey);
  if (!record) return null;
  return (
    <p className="mt-6 text-xs text-faint">
      <PhotoCredit photo={record} />
    </p>
  );
}

/**
 * Homepage — archetype D, the full-bleed 3D scene hero.
 *
 * Twelve sections, in this order:
 *   1  hero (D, WebGL glass core with a CSS orb fallback)
 *   2  platform strip
 *   3  eight services, bento grid
 *   4  the principle: "Machine-read. Human-signed." (clip-path technique 2)
 *   5  industries rail (archetype C, clip-path technique 2 on each card)
 *   6  interactive demo          — the phase-one section, refactored to tokens
 *   7  ROI calculator            — likewise
 *   8  delivery process
 *   9  figures
 *  10  testimonials (labelled as example wording)
 *  11  FAQ
 *  12  closing CTA
 *
 * Archetype D is reserved for this page and /services/enterprise-ai, so no
 * navigation path shows two WebGL scenes.
 */
export default function Home() {
  const services = serviceTiles;

  return (
    <>
      <OrganizationJsonLd />
      <FaqJsonLd items={homeFaqs} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div id="top" className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            {/* 1 — hero */}
            <ArchetypeD hero={homeHero} orbitLabels={orbitLabels} />

            {/* 2 — the orbit: every service and sector as one diagram */}
            <Orbit services={orbitServices} industries={orbitIndustries} />

            {/* 3 — what we build against */}
            <Section labelledBy="platforms-h" tight tone="raised">
              <SectionHeader
                id="platforms-h"
                eyebrow="Built against"
                title="The systems your work already lives in"
                intro="Platforms we integrate with and deploy onto. These are the tools we build against — not customers, partners or endorsements."
                align="center"
              />
              <div className="mt-10">
                <LogoStrip items={platformLogos} label="Platforms AsNexa builds against" columns={6} />
              </div>
            </Section>

            {/* 3 — eight services */}
            <Section id="services" labelledBy="services-h">
              <SectionHeader
                id="services-h"
                eyebrow="What we do"
                title="Eight things we build, and nothing we don't"
                intro="Each one is a service with a defined scope, an evaluation approach and a handover. Pick the one that matches the job; we will tell you if it is the wrong one."
              />
              <ul data-stagger className="mt-12 grid auto-rows-[minmax(12rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {services.map((tile, i) => {
                  const Ico = tile.icon ? icon(tile.icon) : null;
                  const span = tile.span ?? "1x1";
                  const spans = {
                    "1x1": "",
                    "2x1": "sm:col-span-2",
                    "1x2": "lg:row-span-2",
                    "2x2": "sm:col-span-2 lg:row-span-2",
                  } as const;
                  /* The photograph is placed by the tile's span, not by a
                     single rule: a wide tile can carry a full-bleed frame, a
                     tall one a band across its head, and a square one only a
                     disc in the corner. Three placements over eight tiles is
                     what stops the grid reading as one card repeated. */
                  const art = span === "1x1" ? "disc" : span === "1x2" ? "band" : "cover";
                  return (
                    <GlassCard
                      key={tile.title}
                      as="li"
                      data-stagger-item
                      interactive
                      lift={Boolean(tile.href)}
                      padding="none"
                      // Technique 3: one tile in the grid has a corner bitten
                      // out of it, so the bento never reads as eight rectangles.
                      className={`group flex flex-col ${spans[span]} ${
                        i === 3 ? "shape-notch !rounded-none" : ""
                      }`}
                    >
                      {tile.image && art === "cover" && (
                        <KitImage
                          slot={tile.image}
                          sizes="(min-width: 1024px) 48vw, 92vw"
                          fill
                          className="-z-10 tile-art tile-art--cover"
                        />
                      )}
                      <div
                        className={`relative flex flex-1 flex-col p-7 ${
                          art === "disc" ? "tile-body--disc" : ""
                        } ${art === "cover" ? "tile-body--cover" : ""}`}
                      >
                        {tile.image && art === "band" && (
                          <KitImage
                            slot={tile.image}
                            sizes="(min-width: 1024px) 24vw, 92vw"
                            className="tile-art tile-art--band mb-6 h-44 w-full rounded-glass lg:h-64"
                          />
                        )}
                        {tile.image && art === "disc" && (
                          <KitImage
                            slot={tile.image}
                            sizes="8rem"
                            className="tile-art tile-art--disc"
                          />
                        )}
                        {Ico && (
                          <span className="relative inline-flex size-11 items-center justify-center rounded-2xl border border-line-strong bg-raise text-accent transition-colors duration-300 group-hover:bg-accent-2 group-hover:text-on-accent">
                            <Ico aria-hidden="true" className="size-5" />
                          </span>
                        )}
                        <h3 className="relative mt-auto pt-6 font-display text-d3 font-medium leading-tight text-text">
                          {tile.title}
                        </h3>
                        <p className="relative mt-2 text-sm leading-relaxed text-muted">{tile.body}</p>
                        {tile.href ? (
                          <Link
                            href={tile.href}
                            className="relative mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-soft"
                          >
                            Explore
                            <span
                              aria-hidden="true"
                              className="transition-transform duration-300 group-hover:translate-x-1"
                            >
                              →
                            </span>
                          </Link>
                        ) : (
                          <span className="relative mt-4 inline-flex w-fit rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-faint">
                            Page soon
                          </span>
                        )}
                      </div>
                    </GlassCard>
                  );
                })}
              </ul>
            </Section>

            {/* 4 — the principle. Clip-path technique 2: the figure is clipped
                   with polygon() and the same polygon is its shape-outside, so
                   the passage wraps to the diagonal instead of to a box. */}
            <Section id="principle" labelledBy="principle-h" tone="raised">
              <div className="flow-root">
                {/* No `credit` on a clipped figure: the overlay sits in the
                    bottom-right corner, which is exactly the corner the
                    polygon cuts off. The attribution runs under the section. */}
                <figure className="shape-poly">
                  <KitImage slot={principle.figure} sizes="(min-width: 768px) 46vw, 100vw" fill />
                </figure>
                <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">{principle.eyebrow}</p>
                <h2 id="principle-h" className="mt-4 font-display text-d1 font-medium text-balance text-text">
                  {principle.title} <span className="accent-text">{principle.accent}</span>
                </h2>
                {/* No max-width here. Beside a float, a block's max-width is
                    measured from the container's edge, not from the float's —
                    so capping the measure would squeeze these paragraphs into
                    a ribbon. The float itself sets the measure. */}
                {principle.body.map((para, i) => (
                  <p key={i} data-reveal className="mt-6 text-lg leading-relaxed text-pretty text-muted">
                    {para}
                  </p>
                ))}
              </div>
              <PrincipleCredit />
              <ul data-stagger className="mt-14 grid gap-5 md:grid-cols-3">
                {principle.pillars.map((p) => {
                  const Ico = icon(p.icon);
                  return (
                    <GlassCard key={p.title} as="li" data-stagger-item material="thin">
                      <Ico aria-hidden="true" className="size-6 text-accent" />
                      <h3 className="mt-4 font-display text-xl font-medium text-text">{p.title}</h3>
                      <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
                    </GlassCard>
                  );
                })}
              </ul>
            </Section>

            {/* 5 — industries rail */}
            <ArchetypeC
              eyebrow="Where it lands"
              title="One concrete workflow per sector"
              intro="Not a logo wall. For each industry we name the single workflow we would start with, because that is the conversation worth having first."
              items={industryRail}
              idPrefix="ind-"
            />

            {/* 6 — interactive demo (phase-one section, now token-driven) */}
            <Demo />

            {/* 7 — ROI calculator (phase-one section, now token-driven) */}
            <Roi />

            {/* 8 — process */}
            <Section id="process" labelledBy="process-h">
              <SectionHeader
                id="process-h"
                eyebrow="How the work runs"
                title="Six phases, and an evaluation set before the first prompt"
                intro="The order matters more than the length. Writing down the right answers before writing a prompt is what makes everything after it measurable."
              />
              <div className="mt-12">
                <Timeline phases={processPhases} label="Delivery phases" variant="center" />
              </div>
            </Section>

            {/* 9 — figures */}
            <Section labelledBy="figures-h" tone="raised">
              <SectionHeader
                id="figures-h"
                eyebrow="By design"
                title="Numbers we hold ourselves to"
                intro="Design targets and engagement commitments, not measured client outcomes. Each one says what it is."
                align="center"
              />
              <div className="mt-12">
                <StatsStrip stats={homeStats} columns={4} />
              </div>
            </Section>

            {/* 10 — testimonials, labelled */}
            <Section labelledBy="voices-h">
              <SectionHeader
                id="voices-h"
                eyebrow="In their words"
                title="What this work sounds like from the inside"
                intro="Example wording, written by us. We have no approved client quotes to publish yet, and we would rather show the shape of the feedback than invent a name to attach to it."
              />
              <div className="mt-12">
                <Testimonials items={testimonials} label="Example testimonials" />
              </div>
            </Section>

            {/* 11 — FAQ */}
            <Faq
              items={homeFaqs}
              eyebrow="Before you ask"
              title="The seven questions we get every time"
              intro="Including the two most people wait until the second call to ask."
            />

            {/* 12 — closing CTA */}
            <CTABand
              title={homeCta.title}
              accent={homeCta.accent}
              body={homeCta.body}
              primary={homeCta.primary}
              secondary={homeCta.secondary}
              footnote={homeCta.footnote}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
      <HashOpener />
    </>
  );
}
