import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Check, Phone } from "lucide-react";
import { company } from "@/content/site";
import { serviceBySlug } from "@/content/services";
import { photo } from "@/lib/photos";
import { providerOrganization } from "@/pf/lib/schema";
import { SERVICE_COVERS, serviceShareImagePath } from "@/pf/data/service-share-images";
import {
  Accordion,
  Button,
  CTABand,
  Faq,
  FaqJsonLd,
  GlassCard,
  GlassNav,
  KitImage,
  Marquee,
  MotionProvider,
  Section,
  SectionHeader,
  SiteFooter,
  StatCounter,
  StatsStrip,
  SvgDefs,
  Timeline,
  icon,
} from "@/components/kit";
import { ArchetypeA } from "@/components/archetypes";
import { CallLoop } from "@/components/voice/CallLoop";
import {
  callAnatomy,
  callBadge,
  callPatterns,
  callStages,
  phoneProblems,
  voiceCases,
  voiceControls,
  voiceCta,
  voiceFaqs,
  voiceHero,
  voiceLayers,
  voiceOutcomes,
  voicePhases,
  voicePlatforms,
  voiceSectors,
  voiceStack,
  voiceStats,
  voiceUseCases,
} from "@/content/pages/voice-agents";

/** The root layout's title template appends the brand to <title>; og/twitter titles need it spelled out. */
const pageTitle = "AI Voice Agents";
const title = `${pageTitle} | ${company.name}`;
const description =
  "AI voice agents that answer on the first ring, finish the task the caller rang about and hand the rest to a person with context. Every call transcribed.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/services/ai-voice-agents" },
  ...socialMetadata("/services/ai-voice-agents", title, description, {
    url: serviceShareImagePath("ai-voice-agents"),
    alt: "Zara, the AI voice receptionist AsNexa built for Hashmani Hospital",
  }),
};

/* ── structured data ──────────────────────────────────────────────────────── */

function ServiceJsonLd() {
  const service = serviceBySlug("ai-voice-agents");
  const url = company.siteUrl ? `${company.siteUrl}/services/ai-voice-agents` : "/services/ai-voice-agents";
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Voice Agents",
    serviceType: "AI voice agent development",
    description,
    url,
    "@id": `${url}#service`,
    provider: providerOrganization(),
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Voice agent capabilities",
      itemListElement: voiceLayers.map((l) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: l.title, description: l.body },
      })),
    },
    ...(service ? { alternateName: service.name } : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function BreadcrumbJsonLd() {
  const abs = (p: string) => (company.siteUrl ? `${company.siteUrl}${p}` : p);
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
      { "@type": "ListItem", position: 2, name: "Services", item: abs("/services") },
      { "@type": "ListItem", position: 3, name: "AI Voice Agents" },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/* ── the page ─────────────────────────────────────────────────────────────── */

/**
 * AI Voice Agents — archetype A: the shared carousel hero, then the sticky
 * scroll story that walks one call from the first ring to the handoff.
 *
 * Archetype assignment: its neighbour in the Services nav group is Enterprise
 * AI (archetype D), so no two adjacent pages share a layout.
 *
 * Clip-path techniques, two as the system allows:
 *   1 — `.shape-circle`, the floated circular badge inside the sticky column
 *       (supplied by ArchetypeA)
 *   2 — `.shape-poly`, the angled figure the "what the phone costs you" copy
 *       wraps around, with matching clip-path and shape-outside
 * Both collapse to normal flow below 768px, and neither is applied to a
 * container of body text — only to the floated figure the copy flows past.
 */
const cover = SERVICE_COVERS["ai-voice-agents"];

export default function VoiceAgentsPage() {
  const floorPhoto = photo("voice-floor");
  const stackPhoto = photo("voice-telephony");

  return (
    <>
      <ServiceJsonLd />
      <BreadcrumbJsonLd />
      <FaqJsonLd items={voiceFaqs} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            {/* 1 + 2 — hero, then the sticky story with the floated circular
                   badge (clip-path technique 1) */}
            <ArchetypeA hero={voiceHero} story={callAnatomy} badge={callBadge} />

            {/* breadcrumb, under the hero where it does not fight the H1 */}
            <nav aria-label="Breadcrumb" className="shell pb-4">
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
                  AI Voice Agents
                </li>
              </ol>
            </nav>

            {/* cover — Zara, the voice receptionist we delivered */}
            <Section labelledBy="zara-h">
              <SectionHeader
                id="zara-h"
                eyebrow="Built and running"
                title="Zara, the AI receptionist we built for a hospital in Karachi"
                intro="Zara answers inbound patient calls for Hashmani Hospital, places outbound appointment reminders and books into a live Google Calendar, using eight function tools for patient lookup, rescheduling and FAQs."
              />
              <figure className="mt-12">
                <Image
                  src={cover.src}
                  width={cover.width}
                  height={cover.height}
                  alt={cover.alt}
                  sizes="(min-width: 1280px) 1200px, 100vw"
                  className="h-auto w-full rounded-2xl border border-line"
                />
              </figure>
            </Section>

            {/* 3 — the figures we design against */}
            <Section labelledBy="figures-h" tone="raised">
              <SectionHeader
                id="figures-h"
                eyebrow="What we design against"
                title="Four numbers, and what each one actually means"
                intro="Targets and engagement terms, not measured client results. Each is reported on your own traffic during the pilot rather than quoted from a vendor page."
              />
              <div className="mt-12">
                <StatsStrip stats={voiceStats} columns={4} />
              </div>
            </Section>

            {/* 4 — the stack, as a marquee */}
            <Section tight bleed>
              <div className="shell">
                <p className="font-mono text-eyebrow uppercase tracking-[0.18em] text-faint">
                  Telephony, speech and reasoning · chosen per project
                </p>
              </div>
              <div className="mt-6">
                <Marquee items={voicePlatforms} label="Voice platforms and models we build on" speed="slow" />
              </div>
            </Section>

            {/* 5 — what the phone actually costs you.
                   Clip-path technique 2: the angled figure floats and the copy
                   wraps its exact outline. No max-width on the copy beside it —
                   the float sets the measure. */}
            <Section labelledBy="cost-h">
              <SectionHeader
                id="cost-h"
                eyebrow="Where the phone actually costs you"
                title="Your line is not slow because your people are"
                intro="It is slow because every call still needs a person to open the next tab. Here are the four failures we hear described most often, and what changes when an agent takes the first minute of the call."
              />

              <div className="mt-12 flow-root">
                <KitImage
                  slot={{
                    photoKey: "voice-floor",
                    alt: "An operations floor where inbound calls are answered at desks",
                  }}
                  sizes="(min-width: 768px) 46vw, 100vw"
                  className="shape-poly"
                />
                <ol data-stagger className="space-y-5">
                  {phoneProblems.map((p, i) => (
                    <li key={p.title} data-stagger-item className="rounded-2xl border border-line bg-raise p-6">
                      <div className="flex gap-4">
                        <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                        <div>
                          <h3 className="font-display text-xl font-medium leading-snug text-text">{p.title}</h3>
                          <p className="mt-2.5 leading-relaxed text-muted">{p.body}</p>
                          <p className="mt-3 flex items-start gap-2.5 text-sm font-medium leading-relaxed text-accent-soft">
                            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                            {p.answer}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

            </Section>

            {/* 6 — the eight things we actually build */}
            <Section labelledBy="build-h" tone="raised">
              <SectionHeader
                id="build-h"
                eyebrow="What we build"
                title="Eight layers, and you rarely need all eight at once"
                intro="A first deployment is usually one call type on an overflow number. These are the layers that exist underneath it, and the order we tend to add them in."
              />
              <div className="mt-12">
                <Accordion items={voiceLayers} label="Voice agent capabilities" defaultOpen={0} />
              </div>
            </Section>

            {/* 7 — inside one call: the WebGL waveform + the GSAP stage story */}
            <Section id="call-loop" labelledBy="loop-h">
              <SectionHeader
                id="loop-h"
                eyebrow="Inside one call"
                title="Listen, understand, act, confirm — then write it all down"
                intro="A voice agent is not one call to a model. It is a loop running several times a second: transcribing while the caller is still speaking, deciding whether it is allowed to act, calling your systems, and saying out loud what it did. Follow one reschedule through all four stages."
              />
              <div className="mt-12">
                <CallLoop stages={callStages} />
              </div>
            </Section>

            {/* 8 — the six call patterns */}
            <Section labelledBy="patterns-h" tone="raised">
              <SectionHeader
                id="patterns-h"
                eyebrow="Patterns we build"
                title="Picking the wrong pattern is the expensive mistake"
                intro="Most disappointing voice projects are a pattern mismatch, not a model problem: an agent given autonomy it should not have, or a task-completion job built as a deflection bot. These are the six, and what each is genuinely for."
              />
              <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {callPatterns.map((p, i) => (
                  <GlassCard key={p.title} as="li" data-stagger-item interactive lift className="overflow-hidden">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-semibold text-line-strong"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-d3 font-medium leading-tight text-text">{p.title}</h3>
                    <p className="mt-1.5 text-sm font-medium text-accent-soft">{p.summary}</p>
                    <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
                    <p className="mt-5 rounded-2xl border border-line-strong bg-raise px-4 py-3 text-sm leading-relaxed text-muted">
                      <span className="block font-mono text-eyebrow uppercase tracking-[0.18em] text-accent-soft">
                        Best for
                      </span>
                      {p.bestFor}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${p.title} characteristics`}>
                      {p.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-line px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-faint"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                ))}
              </ul>
            </Section>

            {/* 9 — the jobs people actually put an agent on */}
            <Section labelledBy="jobs-h">
              <SectionHeader
                id="jobs-h"
                eyebrow="Where it earns its keep"
                title="Six calls your team takes more often than they should"
                intro="Each is a bounded job with enough volume to be worth automating and a clear point at which the agent should stop. Start with whichever one your own recordings show most of."
              />
              <ol data-stagger className="mt-12 divide-y divide-line border-y border-line">
                {voiceUseCases.map((u, i) => (
                  <li key={u.title} data-stagger-item className="grid gap-5 py-7 lg:grid-cols-[auto_1.3fr_1fr] lg:gap-10">
                    <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-xl font-medium leading-snug text-text">{u.title}</h3>
                      <p className="mt-2.5 leading-relaxed text-muted">{u.body}</p>
                    </div>
                    <ul className="space-y-2" aria-label={`${u.title} outcomes`}>
                      {u.outcomes.map((o) => (
                        <li key={o} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                          <span aria-hidden="true" className="accent-dot mt-2 size-1.5 shrink-0 rounded-full" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </Section>

            {/* 10 — sectors, with a wide band figure */}
            <Section labelledBy="sectors-h" tone="raised">
              <SectionHeader
                id="sectors-h"
                eyebrow="Built around your rules"
                title="The same loop, very different boundaries"
                intro="A clinic's voice agent and a logistics operator's share an architecture and almost nothing else. The rules are where voice projects fail, so they are designed first and written down."
              />

              <figure data-reveal className="mt-12 overflow-hidden rounded-glass-lg">
                <KitImage
                  slot={{
                    photoKey: "voice-call",
                    alt: "A person taking a call at a desk, the kind of conversation an agent handles first",
                  }}
                  sizes="(min-width: 1024px) 72rem, 100vw"
                  className="aspect-[21/7]"
                />
              </figure>

              <ul data-stagger className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {voiceSectors.map((sct) => (
                  <GlassCard key={sct.name} as="li" data-stagger-item material="thin" lift>
                    <h3 className="font-display text-xl font-medium leading-snug text-text">{sct.name}</h3>
                    <p className="mt-2.5 leading-relaxed text-muted">{sct.body}</p>
                    <ul className="mt-5 space-y-2 border-t border-line pt-4">
                      {sct.items.map((it) => (
                        <li key={it} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                          <span aria-hidden="true" className="accent-dot mt-2 size-1.5 shrink-0 rounded-full" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                ))}
              </ul>
            </Section>

            {/* 11 — controls, consent and the boundary */}
            <Section labelledBy="controls-h" tone="deep">
              <SectionHeader
                id="controls-h"
                eyebrow="Agreed before it takes a call"
                title="A voice agent speaks for you, so the limits come first"
                intro="These six are settled during design and confirmed before the agent is pointed at a real number. They are the artefacts your operations, legal and compliance reviewers ask for, which is why they are produced before any code is wired to a phone line."
              />
              <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {voiceControls.map((c) => {
                  const Ico = icon(c.icon);
                  return (
                    <GlassCard key={c.title} as="li" data-stagger-item interactive>
                      <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line-strong bg-raise text-accent">
                        <Ico aria-hidden="true" className="size-5" />
                      </span>
                      <h3 className="mt-5 font-display text-xl font-medium leading-snug text-text">{c.title}</h3>
                      <p className="mt-2.5 leading-relaxed text-muted">{c.body}</p>
                    </GlassCard>
                  );
                })}
              </ul>
            </Section>

            {/* 12 — the stack */}
            <Section labelledBy="stack-h">
              <SectionHeader
                id="stack-h"
                eyebrow="The stack underneath"
                title="Proven voice tooling, chosen for latency and recovery"
                intro="Every choice here is made for how it behaves when a call goes wrong — a dropped packet, a slow tool call, a caller who talks over the agent — rather than for how new it is. We benchmark the speech and reasoning steps on your own call types before committing to a combination."
              />

              <figure data-reveal className="mt-12 overflow-hidden rounded-glass-lg">
                <KitImage
                  slot={{
                    photoKey: "voice-telephony",
                    alt: "Network infrastructure of the kind that carries a voice agent's calls",
                  }}
                  sizes="(min-width: 1024px) 72rem, 100vw"
                  className="aspect-[21/6]"
                />
              </figure>

              <ul data-stagger className="mt-8 grid gap-px overflow-hidden rounded-glass border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {voiceStack.map((col) => (
                  <li key={col.heading} data-stagger-item className="bg-panel p-6">
                    <h3 className="font-mono text-eyebrow uppercase tracking-[0.18em] text-accent-soft">
                      {col.heading}
                    </h3>
                    <ul className="mt-4 space-y-2">
                      {col.items.map((it) => (
                        <li key={it} className="text-sm leading-relaxed text-muted">
                          {it}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm leading-relaxed text-faint">
                Model choice is a cost decision as much as a quality one. We benchmark the reasoning step on your own
                call types first, then run the smallest model that clears the bar.
              </p>
            </Section>

            {/* 13 — how we deliver it */}
            <Section labelledBy="process-h" tone="raised">
              <SectionHeader
                id="process-h"
                eyebrow="How we deliver it"
                title="Eight stages, and you can stop after any of them"
                intro="Each stage hands over an artefact you keep whether or not you continue. The boundary is written in week one, on purpose: it is what lets your reviewers approve the agent while the engineering is still being done."
              />
              <div className="mt-12">
                <Timeline phases={voicePhases} label="How a voice agent is delivered" variant="center" />
              </div>
            </Section>

            {/* 14 — illustrative scenarios, labelled as such on the card */}
            <Section labelledBy="scenarios-h">
              <SectionHeader
                id="scenarios-h"
                eyebrow="What a deployment looks like"
                title="Two scenarios, written out in full"
                intro="Composites of the deployment pattern rather than delivered client engagements — and each card says so, because an illustrative scenario presented as a case study is just a fabricated result."
              />
              <div data-stagger className="mt-12 space-y-8">
                {voiceCases.map((c, i) => (
                  <GlassCard
                    key={c.index}
                    as="article"
                    data-stagger-item
                    padding="none"
                    radius="lg"
                    className="overflow-hidden"
                  >
                    <div
                      className={`grid lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>figure]:order-2" : ""}`}
                    >
                      {c.image && (
                        <figure className="relative min-h-64">
                          <KitImage slot={c.image} sizes="(min-width: 1024px) 36rem, 100vw" fill />
                        </figure>
                      )}
                      <div className="p-7 sm:p-9">
                        <p className="font-mono text-eyebrow uppercase tracking-[0.18em] text-accent-soft">
                          {c.index} · {c.sector}
                        </p>
                        <h3 className="mt-3 font-display text-d3 font-medium leading-tight text-text">{c.title}</h3>

                        <p className="mt-5 font-mono text-eyebrow uppercase tracking-[0.18em] text-faint">
                          The problem
                        </p>
                        <p className="mt-2 leading-relaxed text-muted">{c.challenge}</p>

                        <p className="mt-5 font-mono text-eyebrow uppercase tracking-[0.18em] text-faint">
                          What we would build
                        </p>
                        <p className="mt-2 leading-relaxed text-muted">{c.approach}</p>

                        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
                          {c.stack.map((t) => (
                            <li
                              key={t}
                              className="rounded-full border border-line px-3 py-1 font-mono text-xs text-faint"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="grid gap-px border-t border-line bg-line sm:grid-cols-3">
                      {c.measures.map((m) => (
                        <div key={m.label} className="bg-panel p-6">
                          <StatCounter stat={m} size="sm" />
                        </div>
                      ))}
                    </div>

                    <p className="border-t border-line px-7 py-4 text-sm text-notice sm:px-9">{c.basis}</p>
                  </GlassCard>
                ))}
              </div>
            </Section>

            {/* 15 — what changes once it is running */}
            <Section labelledBy="outcomes-h" tone="raised">
              <SectionHeader
                id="outcomes-h"
                eyebrow="What changes once it is running"
                title="The honest version of the business case"
                intro="Stated as design intent and engagement terms. The figures that depend on your own volumes are measured during the pilot and reported back, rather than promised here."
              />
              <ul data-stagger className="mt-12 grid gap-px overflow-hidden rounded-glass border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                {voiceOutcomes.map((o) => (
                  <li key={o.label} data-stagger-item className="bg-panel p-7">
                    <StatCounter stat={o} size="sm" />
                  </li>
                ))}
              </ul>

              <div data-reveal className="mt-10 flex flex-wrap items-center gap-4 rounded-glass border border-line bg-raise p-7">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-line-strong bg-panel text-accent">
                  <Phone aria-hidden="true" className="size-5" />
                </span>
                <p className="min-w-64 flex-1 leading-relaxed text-muted">
                  The quickest way to find out whether this fits is to send us a handful of call recordings and the
                  one call type your team takes too often. We will tell you what an agent could finish and where we
                  would stop it.
                </p>
                <Button href="/contact" size="md">
                  Scope a voice agent
                </Button>
              </div>
            </Section>

            {/* 16 — FAQ */}
            <Faq
              items={voiceFaqs}
              id="voice-faq"
              eyebrow="Voice agents, answered"
              title="The questions that decide whether this ships"
              intro="Disclosure, escalation, latency, cost and who owns the recordings. If the answer to one of these is a blocker for you, it is better found now than in week six."
              tone="base"
            />

            {/* 17 — closing CTA */}
            <CTABand
              id="voice-cta"
              title={voiceCta.title}
              accent={voiceCta.accent}
              body={voiceCta.body}
              primary={voiceCta.primary}
              secondary={voiceCta.secondary}
              footnote={voiceCta.footnote}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
