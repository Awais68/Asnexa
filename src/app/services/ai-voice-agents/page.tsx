import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Check, Phone } from "lucide-react";
import { company } from "@/content/site";
import { serviceBySlug } from "@/content/services";
import { providerOrganization } from "@/pf/lib/schema";
import { SERVICE_COVERS, serviceShareImagePath } from "@/pf/data/service-share-images";
import {
  Accordion,
  AnswerFirst,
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
  SvgDefs,
  Timeline,
  icon,
} from "@/components/kit";
import { VoiceHero } from "@/components/voice/VoiceHero";
import { CallLine, FigureWipe } from "@/components/voice/CallLine";
import { PatternDeck, UseCaseRows } from "@/components/voice/PatternDeck";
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

/* ── media ────────────────────────────────────────────────────────────────── */

/**
 * Every photograph on this page is a local file in public/services/ai-voice-agents/,
 * converted from public/set/ (the "human with ai", "Medical Appoint", "Misc"
 * and root collections). Each is used exactly ONCE on the page and appears
 * nowhere else on the site — checked by perceptual hash against every other
 * image under public/, which is also how the one near-duplicate in the first
 * shortlist was caught and replaced.
 *
 * The page no longer reads the Unsplash manifest: those slots depended on a
 * sync key and the local set is both on-subject (front desks, operations
 * floors, telephony) and ours to crop.
 */
const LOCAL = "/services/ai-voice-agents";

const media = {
  field: { src: `${LOCAL}/wave-field.webp`, alt: "" as const },
  inset: {
    src: `${LOCAL}/front-desk.webp`,
    alt: "Staff and visitors at a busy hospital service desk, seen through the reception window",
  },
  floor: {
    photoKey: "",
    src: `${LOCAL}/floor-under-load.webp`,
    alt: "An operations floor where inbound calls are answered at banks of desks",
  },
  sectors: {
    photoKey: "",
    src: `${LOCAL}/operations-room.webp`,
    alt: "A monitored operations room, where the rules a voice agent works inside are set",
  },
  stack: {
    photoKey: "",
    src: `${LOCAL}/telephony-cables.webp`,
    alt: "Network cabling of the kind that carries a voice agent's calls",
  },
  boundary: {
    photoKey: "",
    src: `${LOCAL}/boundary-board.webp`,
    alt: "",
  },
  clinic: {
    photoKey: "",
    src: `${LOCAL}/clinic-reception.webp`,
    alt: "A receptionist working at the front desk of a clinic",
  },
  dispatch: {
    photoKey: "",
    src: `${LOCAL}/dispatch-line.webp`,
    alt: "A lit conveyor running away into the dark of a sorting facility",
  },
};

/** Case snapshots carry their own figure, in the order they are written. */
const caseFigures = [media.clinic, media.dispatch];

const cover = SERVICE_COVERS["ai-voice-agents"];

/* ── the page ─────────────────────────────────────────────────────────────── */

/**
 * AI Voice Agents.
 *
 * ONE idea, carried the length of the page: the line. A hairline rail runs
 * down the left gutter and is drawn by scroll, with a node at every section,
 * so the page reads as one call progressing — ring, turn, pause, action,
 * handoff, log — rather than as a stack of peer sections. The hero figure is
 * the same idea in three dimensions: a write head sweeping a timeline with the
 * caller's turn above it and the agent's below.
 *
 * Clip-path, decorative only, and one shape language throughout — the angle:
 *   · the hero figure sits on a polygon() clip-path with a solid accent plate
 *     cut to the identical polygon behind it (technique: polygon + matching bg)
 *   · "what the phone costs you" floats the same polygon with a matching
 *     shape-outside, so the copy wraps its real outline (.shape-poly)
 *   · the controls figure takes one corner off with .shape-notch
 * No clip-path is ever applied to a container of body copy, and all three
 * collapse to normal flow below 768px.
 *
 * Motion, deliberately rationed:
 *   · GSAP — the hero's one orchestrated entrance, the scrubbed call line, and
 *     a clip-path wipe on the three big figures. Nothing else.
 *   · three.js — the hero call trace and the existing radial waveform inside
 *     the call loop. Both mount after idle, pause off screen, and sit on top
 *     of a solid CSS still that is what most visitors actually see.
 *   · Framer Motion — the pattern deck and the jobs list: arrive once, then
 *     respond to the pointer and to focus, and collapse under reduced motion.
 *   · MotionProvider's declarative reveals carry everything else.
 */
export default function VoiceAgentsPage() {
  return (
    <>
      <ServiceJsonLd />
      <BreadcrumbJsonLd />
      <FaqJsonLd items={voiceFaqs} />

      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <VoiceHero hero={voiceHero} media={{ field: media.field, inset: media.inset }} />
            <AnswerFirst
              question="What can an AI voice agent handle?"
              answer="An AI voice agent connects a phone conversation to defined tasks in business systems, such as answering questions, collecting a request or routing a call. The design also defines when the agent should transfer the caller to a person and what context to pass along."
              relatedLinks={[
                { label: "Healthcare AI solutions", href: "/industries/healthcare" },
                { label: "Hospitality AI solutions", href: "/industries/hospitality" },
              ]}
            />

            {/* breadcrumb, under the hero where it does not fight the H1 */}
            <nav aria-label="Breadcrumb" className="shell pt-7">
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

            <CallLine>
              {/* ── the one that is already running ─────────────────────── */}
              <Section labelledBy="zara-h" data-line-node>
                <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
                  <SectionHeader
                    id="zara-h"
                    eyebrow="Built and running"
                    title="Zara, the AI Receptionist We Built for a Hospital in Karachi"
                    intro="Zara answers inbound patient calls for Hashmani Hospital, places outbound appointment reminders and books into a live Google Calendar, using eight function tools for patient lookup, rescheduling and FAQs."
                  />
                  <FigureWipe from="right" className="relative">
                    <Image
                      src={cover.src}
                      width={cover.width}
                      height={cover.height}
                      alt={cover.alt}
                      sizes="(min-width: 1024px) 44rem, 100vw"
                      className="voice-cut voice-cut-flip h-auto w-full"
                    />
                    <span className="voice-plate voice-plate-flip" aria-hidden="true" />
                  </FigureWipe>
                </div>
              </Section>

              {/* ── the anatomy of one call, held beside its panels ─────── */}
              <Section labelledBy="story-h" tone="raised" data-line-node>
                <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
                  <div className="lg:sticky lg:top-28 lg:self-start">
                    <SectionHeader
                      id="story-h"
                      eyebrow="Applied AI · Voice"
                      title="What Actually Happens Between the Ring and the Handoff"
                      intro={callBadge.note}
                    />
                    <div className="mt-9 border-t border-line pt-7">
                      <StatCounter stat={{ ...callBadge, note: "" }} size="lg" />
                    </div>
                  </div>

                  <ol data-stagger className="space-y-4">
                    {callAnatomy.map((s) => (
                      <GlassCard key={s.title} as="li" data-stagger-item interactive lift>
                        <h3 className="font-display text-d3 font-medium text-text">{s.title}</h3>
                        <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
                      </GlassCard>
                    ))}
                  </ol>
                </div>
              </Section>

              {/* ── the figures we design against ───────────────────────── */}
              <Section labelledBy="figures-h" data-line-node>
                <SectionHeader
                  id="figures-h"
                  eyebrow="What we design against"
                  title="Four Numbers, and What Each One Actually Means"
                  intro="Targets and engagement terms, not measured client results. Each is reported on your own traffic during the pilot rather than quoted from a vendor page."
                />
                <ul
                  data-stagger
                  className="mt-12 grid gap-px overflow-hidden rounded-glass border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
                >
                  {voiceStats.map((s) => (
                    <li key={s.label} data-stagger-item className="bg-panel p-7">
                      <StatCounter stat={s} size="sm" />
                    </li>
                  ))}
                </ul>
              </Section>

              {/* ── the stack, as a marquee ─────────────────────────────── */}
              <Section tight bleed>
                <div className="shell">
                  <p className="font-mono text-eyebrow uppercase tracking-[0.18em] text-faint">
                    Telephony, speech and reasoning · chosen per project
                  </p>
                </div>
                <div className="mt-6 border-y border-line py-7">
                  <Marquee items={voicePlatforms} label="Voice platforms and models we build on" speed="slow" />
                </div>
              </Section>

              {/* ── what the phone actually costs you ───────────────────── */}
              <Section labelledBy="cost-h" data-line-node>
                <SectionHeader
                  id="cost-h"
                  eyebrow="Where the phone actually costs you"
                  title="Your Line Is Not Slow Because Your People Are"
                  intro="It is slow because every call still needs a person to open the next tab. Here are the four failures we hear described most often, and what changes when an agent takes the first minute of the call."
                />

                {/* Clip-path: the angled figure floats and the copy wraps its
                    exact outline. No max-width on the copy beside it — the
                    float sets the measure. */}
                <div className="mt-12 flow-root">
                  <KitImage
                    slot={media.floor}
                    sizes="(min-width: 768px) 46vw, 100vw"
                    className="shape-poly"
                  />
                  <ol data-stagger className="space-y-5">
                    {phoneProblems.map((p) => (
                      <li
                        key={p.title}
                        data-stagger-item
                        className="border-l-2 border-line-strong pl-6 transition-colors duration-300 hover:border-accent-2"
                      >
                        <h3 className="font-display text-xl font-medium leading-snug text-text">{p.title}</h3>
                        <p className="mt-2.5 leading-relaxed text-muted">{p.body}</p>
                        <p className="mt-3 flex items-start gap-2.5 text-sm font-medium leading-relaxed text-accent-soft">
                          <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                          {p.answer}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </Section>

              {/* ── the eight things we actually build ──────────────────── */}
              <Section labelledBy="build-h" tone="raised" data-line-node>
                <SectionHeader
                  id="build-h"
                  eyebrow="What we build"
                  title="Eight Layers, and You Rarely Need All Eight at Once"
                  intro="A first deployment is usually one call type on an overflow number. These are the layers that exist underneath it, and the order we tend to add them in."
                />
                <div className="mt-12">
                  <Accordion items={voiceLayers} label="Voice agent capabilities" defaultOpen={0} />
                </div>
              </Section>

              {/* ── inside one call ─────────────────────────────────────── */}
              <Section id="call-loop" labelledBy="loop-h" data-line-node>
                <SectionHeader
                  id="loop-h"
                  eyebrow="Inside one call"
                  title="Listen, Understand, Act, Confirm — Then Write It All Down"
                  intro="A voice agent is not one call to a model. It is a loop running several times a second: transcribing while the caller is still speaking, deciding whether it is allowed to act, calling your systems, and saying out loud what it did. Follow one reschedule through all four stages."
                />
                <div className="mt-12">
                  <CallLoop stages={callStages} />
                </div>
              </Section>

              {/* ── the six call patterns ───────────────────────────────── */}
              <Section labelledBy="patterns-h" tone="raised" data-line-node>
                <SectionHeader
                  id="patterns-h"
                  eyebrow="Patterns we build"
                  title="Picking the Wrong Pattern Is the Expensive Mistake"
                  intro="Most disappointing voice projects are a pattern mismatch, not a model problem: an agent given autonomy it should not have, or a task-completion job built as a deflection bot. These are the six, and what each is genuinely for."
                />
                <PatternDeck patterns={callPatterns} />
              </Section>

              {/* ── the jobs people actually put an agent on ────────────── */}
              <Section labelledBy="jobs-h" data-line-node>
                <SectionHeader
                  id="jobs-h"
                  eyebrow="Where it earns its keep"
                  title="Six Calls Your Team Takes More Often Than They Should"
                  intro="Each is a bounded job with enough volume to be worth automating and a clear point at which the agent should stop. Start with whichever one your own recordings show most of."
                />
                <UseCaseRows cases={voiceUseCases} />
              </Section>

              {/* ── sectors ─────────────────────────────────────────────── */}
              <Section labelledBy="sectors-h" tone="raised" data-line-node>
                <SectionHeader
                  id="sectors-h"
                  eyebrow="Built around your rules"
                  title="The Same Loop, Very Different Boundaries"
                  intro="A clinic's voice agent and a logistics operator's share an architecture and almost nothing else. The rules are where voice projects fail, so they are designed first and written down."
                />

                <FigureWipe className="mt-12 overflow-hidden rounded-glass-lg">
                  <KitImage slot={media.sectors} sizes="(min-width: 1024px) 72rem, 100vw" className="aspect-[21/7]" />
                </FigureWipe>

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

              {/* ── controls, consent and the boundary ──────────────────── */}
              <Section labelledBy="controls-h" tone="deep" data-line-node>
                <div className="grid gap-12 lg:grid-cols-[1fr_0.75fr] lg:items-start lg:gap-16">
                  <SectionHeader
                    id="controls-h"
                    eyebrow="Agreed before it takes a call"
                    title="A Voice Agent Speaks for You, So the Limits Come First"
                    intro="These six are settled during design and confirmed before the agent is pointed at a real number. They are the artefacts your operations, legal and compliance reviewers ask for, which is why they are produced before any code is wired to a phone line."
                  />
                  {/* Clip-path: one corner taken off the figure, the same angle
                      the hero and the floated figure are cut on. Decorative. */}
                  <FigureWipe from="right" className="overflow-hidden">
                    <KitImage
                      slot={media.boundary}
                      sizes="(min-width: 1024px) 28rem, 100vw"
                      className="shape-notch aspect-[16/10]"
                    />
                  </FigureWipe>
                </div>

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

              {/* ── the stack ───────────────────────────────────────────── */}
              <Section labelledBy="stack-h" data-line-node>
                <SectionHeader
                  id="stack-h"
                  eyebrow="The stack underneath"
                  title="Proven Voice Tooling, Chosen for Latency and Recovery"
                  intro="Every choice here is made for how it behaves when a call goes wrong — a dropped packet, a slow tool call, a caller who talks over the agent — rather than for how new it is. We benchmark the speech and reasoning steps on your own call types before committing to a combination."
                />

                <FigureWipe className="mt-12 overflow-hidden rounded-glass-lg">
                  <KitImage slot={media.stack} sizes="(min-width: 1024px) 72rem, 100vw" className="aspect-[21/6]" />
                </FigureWipe>

                <ul
                  data-stagger
                  className="mt-8 grid gap-px overflow-hidden rounded-glass border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
                >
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

                <p className="mt-6 max-w-3xl text-sm leading-relaxed text-faint">
                  Model choice is a cost decision as much as a quality one. We benchmark the reasoning step on your
                  own call types first, then run the smallest model that clears the bar.
                </p>
              </Section>

              {/* ── how we deliver it ───────────────────────────────────── */}
              <Section labelledBy="process-h" tone="raised" data-line-node>
                <SectionHeader
                  id="process-h"
                  eyebrow="How we deliver it"
                  title="Eight Stages, and You Can Stop After Any of Them"
                  intro="Each stage hands over an artefact you keep whether or not you continue. The boundary is written in week one, on purpose: it is what lets your reviewers approve the agent while the engineering is still being done."
                />
                <div className="mt-12">
                  <Timeline phases={voicePhases} label="How a voice agent is delivered" variant="center" />
                </div>
              </Section>

              {/* ── illustrative scenarios ──────────────────────────────── */}
              <Section labelledBy="scenarios-h" data-line-node>
                <SectionHeader
                  id="scenarios-h"
                  eyebrow="What a deployment looks like"
                  title="Two Scenarios, Written Out in Full"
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
                      <div className={`grid lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>figure]:order-2" : ""}`}>
                        <figure className="relative min-h-64">
                          <KitImage slot={caseFigures[i]} sizes="(min-width: 1024px) 36rem, 100vw" fill />
                        </figure>
                        <div className="p-7 sm:p-9">
                          <p className="font-mono text-eyebrow uppercase tracking-[0.18em] text-accent-soft">
                            {c.sector}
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

              {/* ── what changes once it is running ─────────────────────── */}
              <Section labelledBy="outcomes-h" tone="raised" data-line-node>
                <SectionHeader
                  id="outcomes-h"
                  eyebrow="What changes once it is running"
                  title="The Honest Version of the Business Case"
                  intro="Stated as design intent and engagement terms. The figures that depend on your own volumes are measured during the pilot and reported back, rather than promised here."
                />
                <ul
                  data-stagger
                  className="mt-12 grid gap-px overflow-hidden rounded-glass border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
                >
                  {voiceOutcomes.map((o) => (
                    <li key={o.label} data-stagger-item className="bg-panel p-7">
                      <StatCounter stat={o} size="sm" />
                    </li>
                  ))}
                </ul>

                <div
                  data-reveal
                  className="mt-10 flex flex-wrap items-center gap-4 rounded-glass border border-line bg-raise p-7"
                >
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
            </CallLine>

            {/* ── FAQ ──────────────────────────────────────────────────── */}
            <Faq
              items={voiceFaqs}
              id="voice-faq"
              eyebrow="Voice agents, answered"
              title="The Questions That Decide Whether This Ships"
              intro="Disclosure, escalation, latency, cost and who owns the recordings. If the answer to one of these is a blocker for you, it is better found now than in week six."
              tone="base"
            />

            {/* ── closing CTA ──────────────────────────────────────────── */}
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
