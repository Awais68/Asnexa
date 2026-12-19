import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileSearch } from "lucide-react";
import { socialMetadata } from "@/pf/lib/seo";
import { company } from "@/content/site";
import { providerOrganization } from "@/pf/lib/schema";
import {
  Button,
  AnswerFirst,
  CTABand,
  Faq,
  FaqJsonLd,
  GlassCard,
  GlassNav,
  MotionProvider,
  Section,
  SectionHeader,
  SiteFooter,
  StatsStrip,
  SvgDefs,
  Timeline,
  icon,
} from "@/components/kit";
import { HeroBackdrop, HeroCopy } from "@/components/archetypes";
import { RagChatDemo } from "@/components/rag/RagChatDemo";
import { RetrievalLoop } from "@/components/rag/RetrievalLoop";
import { IndustryPanels } from "@/components/rag/IndustryPanels";
import { StackTabs } from "@/components/rag/StackTabs";
import { RagMediaImage } from "@/components/rag/RagMediaImage";
import { RagScrollFx } from "@/components/rag/RagScrollFx";
import { glassBlur } from "@/components/rag/glass";
import {
  ragChallenges,
  ragCta,
  ragDemo,
  ragFaqs,
  ragHero,
  ragHeroMedia,
  ragIndustries,
  ragOutcomes,
  ragPhases,
  ragServices,
  ragStack,
  ragStageMedia,
  ragStages,
  ragStats,
  ragSubnav,
  ragWhy,
  retrievalStages,
} from "@/content/pages/rag-chatbots";

const path = "/services/rag-chatbots";
/** The root layout's title template appends the brand; og/twitter titles need it spelled out. */
const pageTitle = "RAG Chatbot Development Services";
const title = `${pageTitle} | ${company.name}`;
const description =
  "RAG chatbots that answer from your approved documents, cite the exact passage, respect user permissions and say so when they can't find an answer.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: path },
  ...socialMetadata(path, title, description),
};

/* ── structured data ──────────────────────────────────────────────────────── */

function JsonLd() {
  const abs = (p: string) => (company.siteUrl ? `${company.siteUrl}${p}` : p);
  const url = abs(path);
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "RAG Chatbot Development",
    serviceType: "Retrieval-augmented generation chatbot development",
    description,
    url,
    "@id": `${url}#service`,
    provider: providerOrganization(),
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "RAG chatbot services",
      itemListElement: ragServices.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.body },
      })),
    },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
      { "@type": "ListItem", position: 2, name: "Services", item: abs("/services") },
      { "@type": "ListItem", position: 3, name: "RAG Chatbots" },
    ],
  };
  return (
    <>
      {[service, crumbs].map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}

/* ── decorative pieces ────────────────────────────────────────────────────── */

/**
 * The hero photo: a circle clip-path (opened by RagScrollFx) with an
 * inverted-cutout ring around it, an evenodd annulus, so the ring is a true hole
 * and the hero's grid shows through it. It sits behind the chat window's
 * liquid glass, so the part under the window reads as a blur of the photo and
 * only the part outside it is sharp. Purely decorative: aria-hidden, and its
 * alt text lives in the content file for the day it becomes content.
 */
function HeroPhoto() {
  return (
    <div
      aria-hidden="true"
      data-rag-hero-photo
      className="pointer-events-none absolute -right-2 -top-16 z-0 size-28 sm:-right-6 sm:-top-20 sm:size-36 md:-right-5 md:-top-28 md:size-56 lg:size-60"
    >
      <svg
        data-rag-hero-ring
        viewBox="0 0 100 100"
        className="absolute -inset-[14%] size-[128%] text-accent-2-text"
      >
        <path
          fillRule="evenodd"
          className="fill-current opacity-25"
          d="M50 0a50 50 0 1 1 0 100A50 50 0 1 1 50 0ZM50 7a43 43 0 1 0 0 86A43 43 0 1 0 50 7Z"
        />
        <circle cx="50" cy="3.5" r="2.4" className="fill-accent" />
        <circle cx="96.5" cy="50" r="1.6" className="fill-mint" />
      </svg>
      <div data-rag-hero-clip className="absolute inset-0 [clip-path:circle(50%_at_50%_50%)]">
        <RagMediaImage media={ragHeroMedia} sizes="(min-width: 1024px) 16rem, 9rem" fill treatment="none" priority />
      </div>
    </div>
  );
}

/** Flat, blurred colour fields for the liquid-glass rows to refract. No ramps. */
function GlassBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div data-parallax="-18" className="absolute -left-40 top-[18%] size-[30rem] rounded-full bg-accent-2/25 blur-3xl" />
      <div data-parallax="14" className="absolute -right-32 top-[52%] size-[26rem] rounded-full bg-accent/20 blur-3xl" />
      <div data-parallax="-10" className="absolute left-1/3 bottom-[4%] size-[22rem] rounded-full bg-mint/15 blur-3xl" />
    </div>
  );
}

/* ── the page ─────────────────────────────────────────────────────────────── */

/**
 * RAG Chatbots: a bespoke page with its own split hero, a live chat widget
 * over the WebGL retrieval field, rather than one of the six archetypes. Its
 * Services-nav neighbours (AI Chatbots and AI Automation) render through the
 * catalogue template, so no adjacent page shares this layout.
 *
 * Motion: Three.js for the embedding field (hero and retrieval loop), GSAP for
 * the scroll-driven loop and the kit's data-* reveals, Framer Motion for the
 * chat choreography, the industry panels and the stack tabs.
 *
 * The hero photo is a circle clip-path inside an evenodd (inverted cutout)
 * ring, opened and drifted by RagScrollFx, which also runs the curtain-wipe
 * section transition on every `wipe` image. GSAP loads on demand there.
 *
 * Clip-path techniques on the body sections, two as the system allows:
 *   2 — `.shape-poly` / `.shape-poly-right`: each service's angled figure,
 *       with matching clip-path and shape-outside, mirrored row by row so the
 *       copy wraps its exact outline
 *   5 — `.shape-organic`: the "every stage" figure, an external SVG for
 *       shape-outside plus the inline #ds-organic clipPath
 * Both collapse to normal flow below 768px and are applied only to the
 * floated figures, never to a block of body text.
 */
export default function RagChatbotsPage() {
  const industryImages = ragIndustries.map((ind) => (
    <RagMediaImage key={ind.name} media={ind.media} sizes="(min-width: 1024px) 50vw, 100vw" fill treatment="none" />
  ));

  return (
    <>
      <JsonLd />
      <FaqJsonLd items={ragFaqs} />

      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main
            id="main"
            tabIndex={-1}
            className="outline-none [&_section[id]]:scroll-mt-[calc(var(--header-h)+5rem)]"
          >
            {/* 1 — hero: copy left, live assistant over the 3D field right */}
            <section aria-labelledby="rag-hero-h" className="relative isolate overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
              <HeroBackdrop />
              <div
                aria-hidden="true"
                className="absolute -right-40 top-10 -z-10 size-[38rem] rounded-full bg-accent-2/20 blur-3xl"
              />
              <div className="shell grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
                <HeroCopy
                  hero={ragHero}
                  headingId="rag-hero-h"
                  titleClassName="text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[1.02] tracking-[-0.03em]"
                />
                <div data-hero-in className="relative mx-auto w-full max-w-md lg:max-w-none">
                  <HeroPhoto />
                  <div className="relative z-[1]">
                    <RagChatDemo turns={ragDemo} />
                  </div>
                </div>
              </div>
            </section>

            <AnswerFirst
              question="What is a RAG chatbot?"
              answer="A RAG chatbot retrieves passages from a selected knowledge collection and uses them to ground its responses, often with citations. Its implementation can include document ingestion, permission-aware retrieval, evaluation and human handoff. Retrieval can still miss or misstate evidence, so both sources and answers need testing."
              relatedLinks={[
                { label: "AI chatbot development", href: "/services/ai-chatbots" },
                { label: "Enterprise AI development", href: "/services/enterprise-ai" },
              ]}
            />

            {/* 2 — breadcrumb, then the sticky glass sub-nav */}
            <nav aria-label="Breadcrumb" className="shell pb-5">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-eyebrow uppercase tracking-[0.18em] text-faint">
                <li>
                  <Link href="/" className="transition-colors hover:text-text">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services" className="transition-colors hover:text-text">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-accent-soft">
                  RAG Chatbots
                </li>
              </ol>
            </nav>
            <nav
              aria-label="On this page"
              className="sticky top-[calc(var(--header-h)+0.9rem)] z-30 px-3 sm:px-5"
            >
              <ul className="lglass-panel mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1.5 shadow-lg">
                {ragSubnav.map((l) => (
                  <li key={l.href} className="shrink-0">
                    <a
                      href={l.href}
                      className="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold text-muted transition-colors hover:bg-raise-2 hover:text-text"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* 3 — what we build: angled figures the copy wraps (technique 2) */}
            <Section id="services" labelledBy="services-h" className="relative isolate overflow-clip">
              <GlassBackdrop />
              <SectionHeader
                id="services-h"
                eyebrow="What we build"
                title="Everything you need to launch, and keep running, a RAG chatbot"
                intro="From the first audit of your documents to the monthly evaluation run after launch. Six services you can take together or one at a time."
                align="center"
              />
              <div className="mt-16 space-y-10 lg:space-y-14">
                {ragServices.map((s, i) => (
                  <article
                    key={s.title}
                    data-reveal
                    className="lglass flow-root rounded-glass-lg p-4 sm:p-6"
                    style={glassBlur}
                  >
                    <RagMediaImage
                      media={s.media}
                      sizes="(min-width: 768px) 40vw, 100vw"
                      wipe
                      className={`shape-poly shape-poly-compact ${s.side === "right" ? "shape-poly-right" : ""}`}
                    />
                    <div className="pt-2 sm:px-2 md:pt-6">
                      <p className="font-mono text-eyebrow uppercase tracking-[0.18em] text-accent-soft">
                        {String(i + 1).padStart(2, "0")} · Service
                      </p>
                      <h3 className="mt-3 font-display text-d2 font-medium leading-tight text-text">{s.title}</h3>
                      {s.stat && (
                        <p className="mt-5 inline-flex items-baseline gap-3 rounded-2xl border border-line-strong bg-panel px-4 py-2.5">
                          <span className="font-display text-2xl font-semibold text-accent">{s.stat.value}</span>
                          <span className="text-sm text-muted">{s.stat.label}</span>
                        </p>
                      )}
                      <p className="mt-5 text-lg leading-relaxed text-muted">{s.body}</p>
                      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${s.title}: includes`}>
                        {s.tags.map((t) => (
                          <li
                            key={t}
                            className="lglass-thin rounded-full px-3 py-1 font-mono text-xs uppercase tracking-[0.08em] text-muted"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </Section>

            {/* 4 — business challenges */}
            <Section id="challenges" labelledBy="challenges-h" tone="raised">
              <SectionHeader
                id="challenges-h"
                eyebrow="Business challenges, solved"
                title="Six problems a RAG chatbot actually fixes"
                intro="Each one starts with knowledge you already have written down but that people can't find, can't trust or can't see. Here's what changes."
              />
              <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {ragChallenges.map((c) => {
                  const Ico = icon(c.icon);
                  return (
                    <GlassCard key={c.problem} as="li" data-stagger-item interactive lift>
                      <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line-strong bg-raise text-accent">
                        <Ico aria-hidden="true" className="size-5" />
                      </span>
                      <h3 className="mt-5 font-display text-xl font-medium leading-snug text-text">{c.problem}</h3>
                      <p className="mt-2.5 leading-relaxed text-muted">{c.body}</p>
                      <p className="mt-4 flex items-start gap-2.5 border-t border-line pt-4 text-sm font-medium leading-relaxed text-accent-soft">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                        {c.answer}
                      </p>
                    </GlassCard>
                  );
                })}
              </ul>
            </Section>

            {/* 5 — the retrieval loop: Three.js field + GSAP stages */}
            <Section id="retrieval-loop" labelledBy="loop-h">
              <SectionHeader
                id="loop-h"
                eyebrow="How retrieval works"
                title="Ingest, index, retrieve, answer, with a source behind every line"
                intro="A RAG chatbot isn't one call to a model. It's a pipeline that decides what the model is allowed to read before it says anything. Follow one customer question through all four stages."
              />
              <div className="mt-12">
                <RetrievalLoop stages={retrievalStages} />
              </div>
            </Section>

            {/* 6 — industries: Framer Motion expanding panels */}
            <Section id="industries" labelledBy="industries-h" tone="raised">
              <SectionHeader
                id="industries-h"
                eyebrow="Industries we serve"
                title="Built around how your industry works"
                intro="The pipeline is the same everywhere. What changes is which sources count, who may see them, and where the assistant must stop and hand over to a person."
              />
              <div className="mt-12">
                <IndustryPanels industries={ragIndustries} images={industryImages} />
              </div>
            </Section>

            {/* 7 — process */}
            <Section id="process" labelledBy="process-h">
              <SectionHeader
                id="process-h"
                eyebrow="How we deliver it"
                title="A clear path from idea to a working chatbot"
                intro="Six stages, each with something you keep whether or not you continue. The evaluation set is written in week one, so every decision after that is measured."
              />
              <div className="mt-12">
                <Timeline phases={ragPhases} label="How a RAG chatbot is delivered" variant="center" />
              </div>
              <div data-reveal className="mt-10 flex justify-center">
                <Button href="/contact" size="md">
                  Tell us about your documents
                </Button>
              </div>
            </Section>

            {/* 8 — tech stack: Framer Motion tabs */}
            <Section id="stack" labelledBy="stack-h" tone="raised">
              <SectionHeader
                id="stack-h"
                eyebrow="What technologies we use"
                title="Built on proven technology, not experiments"
                intro="Chosen per project for accuracy on your content, data residency and running cost. We benchmark on your own questions before committing to a model or a vector store."
                align="center"
              />
              <div className="mt-12">
                <StackTabs groups={ragStack} />
              </div>
            </Section>

            {/* 9 — outcomes: sticky statement left, benefits right */}
            <Section labelledBy="outcomes-h">
              <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <div className="lg:sticky lg:top-[calc(var(--header-h)+6rem)] lg:self-start">
                  <SectionHeader
                    id="outcomes-h"
                    eyebrow="Business impact"
                    title="What a working RAG chatbot actually does for your business"
                    intro="Stated as design intent. The figures that depend on your own volumes are measured during the pilot and reported back, not promised here."
                  />
                  <span
                    aria-hidden="true"
                    className="mt-10 hidden size-28 items-center justify-center rounded-[2rem] border border-line-strong bg-raise text-accent lg:inline-flex"
                    data-float
                  >
                    <FileSearch className="size-12" />
                  </span>
                </div>
                <ol data-stagger className="space-y-4">
                  {ragOutcomes.map((o, i) => {
                    const Ico = icon(o.icon);
                    return (
                      <GlassCard key={o.title} as="li" data-stagger-item interactive className="flex gap-5">
                        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-2 text-on-accent">
                          <Ico aria-hidden="true" className="size-5" />
                        </span>
                        <div>
                          <p className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</p>
                          <h3 className="font-display text-xl font-medium leading-snug text-text">{o.title}</h3>
                          <p className="mt-2 leading-relaxed text-muted">{o.body}</p>
                        </div>
                      </GlassCard>
                    );
                  })}
                </ol>
              </div>
            </Section>

            {/* 10 — every stage: organic SVG figure the copy wraps (technique 5) */}
            <Section labelledBy="stages-h" tone="raised">
              <SectionHeader
                id="stages-h"
                eyebrow="Who we work with"
                title="RAG chatbot solutions for businesses at every stage"
                intro="Whether you're validating a first assistant or replacing an enterprise search tool, the pipeline scales with you, and you don't rebuild it at each step."
              />
              <div className="mt-12 flow-root">
                <figure className="shape-organic shape-organic-left">
                  <div className="shape-organic__clip">
                    <RagMediaImage media={ragStageMedia} sizes="(min-width: 768px) 44vw, 100vw" fill treatment="soft" wipe />
                  </div>
                </figure>
                <ol data-stagger className="space-y-4">
                  {ragStages.map((s, i) => (
                    <li key={s.title} data-stagger-item className="py-3">
                      <p className="font-mono text-eyebrow uppercase tracking-[0.18em] text-accent-soft">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 font-display text-d3 font-medium leading-tight text-text">{s.title}</h3>
                      <p className="mt-2.5 leading-relaxed text-muted">{s.body}</p>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 leading-relaxed text-muted">
                  Not sure which one fits? Most teams start with a single audience and a single source set, measure it
                  for a few weeks, and grow from there. That&rsquo;s the cheapest way to find out what your users
                  actually ask.{" "}
                  <Link href="/contact" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
                    Talk it through with us <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </p>
              </div>
            </Section>

            {/* 11 — why us + figures */}
            <Section labelledBy="why-h" tone="deep">
              <SectionHeader
                id="why-h"
                eyebrow="Why choose us"
                title="Working with us is an investment in answers you can trust"
                intro="Three commitments that shape every RAG project we take on, and the numbers we hold ourselves to."
              />
              <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-3">
                {ragWhy.map((w) => {
                  const Ico = icon(w.icon);
                  return (
                    <GlassCard key={w.title} as="li" data-stagger-item interactive lift>
                      <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line-strong bg-raise text-accent">
                        <Ico aria-hidden="true" className="size-5" />
                      </span>
                      <h3 className="mt-5 font-display text-xl font-medium leading-snug text-text">{w.title}</h3>
                      <p className="mt-2.5 leading-relaxed text-muted">{w.body}</p>
                    </GlassCard>
                  );
                })}
              </ul>
              <div className="mt-12">
                <StatsStrip stats={ragStats} columns={4} />
              </div>
            </Section>

            {/* 12 — FAQ */}
            <Faq
              items={ragFaqs}
              id="rag-faq"
              eyebrow="RAG chatbots, answered"
              title="Frequently Asked Questions"
              intro="Accuracy, data, permissions, cost and timelines. If one of these is a blocker for you, it's better to find out now than in week six."
              tone="base"
            />

            {/* 13 — closing CTA */}
            <CTABand
              id="rag-cta"
              title={ragCta.title}
              accent={ragCta.accent}
              body={ragCta.body}
              primary={ragCta.primary}
              secondary={ragCta.secondary}
              footnote={ragCta.footnote}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
        <RagScrollFx />
      </div>
    </>
  );
}
