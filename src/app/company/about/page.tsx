import type { Metadata } from "next";
import Link from "next/link";
import { X } from "lucide-react";
import { company } from "@/content/site";
import {
  Accordion,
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
  Timeline,
} from "@/components/kit";
import { icon } from "@/components/kit/icons";
import { ArchetypeE } from "@/components/archetypes";
import { processPhases } from "@/content/pages/home";
import {
  aboutBody,
  aboutCta,
  aboutFaqs,
  aboutFigure,
  aboutHero,
  aboutQuote,
  aboutStats,
  notForUs,
  principles,
  relatedLinks,
  stackLogos,
  story,
  whatWeDo,
} from "@/content/pages/about";

const title = `About | ${company.name}`;
const description =
  "AsNexa Technologies is a small, remote applied-AI studio. We specialise in the half of an AI project that decides whether it reaches production: evaluation, retrieval, integration and handover.";

export const metadata: Metadata = {
  title,
  description,
  alternates: company.siteUrl ? { canonical: "/company/about" } : undefined,
  openGraph: { title, description },
};

/**
 * About — archetype E, the editorial / magazine hero.
 *
 * Twelve sections: editorial hero (drop cap, organic float, squeezed
 * pull-quote), what we do, operating principles, figures, the studio's story,
 * the method, what we will not take on, the stack, people, related pages, FAQ
 * and the closing CTA.
 *
 * Archetype E is used here and nowhere adjacent in the navigation; its
 * neighbours in the Company group are How We Work and Contact (archetype A).
 */
export default function AboutPage() {
  return (
    <>
      <FaqJsonLd items={aboutFaqs} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            {/* 1 — editorial hero: clip-path techniques 4 and 5 */}
            <ArchetypeE hero={aboutHero} body={aboutBody} quote={aboutQuote} figure={aboutFigure} />

            {/* 2 — what the studio does */}
            <Section labelledBy="do-h" tone="raised">
              <SectionHeader
                id="do-h"
                eyebrow="What we actually do"
                title="Four things, in this order"
                intro="The order is the method. Reversing any two of them is how an AI project ends up with a convincing demo and no route to production."
              />
              <ol data-stagger className="mt-12 grid gap-5 sm:grid-cols-2">
                {whatWeDo.map((w, i) => {
                  const Ico = icon(w.icon);
                  return (
                    <GlassCard key={w.title} as="li" data-stagger-item interactive lift>
                      <div className="flex items-center gap-4">
                        <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line-strong bg-raise text-accent">
                          <Ico aria-hidden="true" className="size-5" />
                        </span>
                        <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <h3 className="mt-5 font-display text-d3 font-medium leading-tight text-text">{w.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{w.body}</p>
                    </GlassCard>
                  );
                })}
              </ol>
            </Section>

            {/* 3 — operating principles */}
            <Section labelledBy="principles-h">
              <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <SectionHeader
                    id="principles-h"
                    eyebrow="Operating principles"
                    title="Six rules, each with a cost"
                    intro="A principle that has never cost you anything is a preference. These have each lost us work at least once, which is how we know they are load-bearing."
                  />
                </div>
                <Accordion items={principles} label="Operating principles" defaultOpen={0} />
              </div>
            </Section>

            {/* 4 — figures about the studio */}
            <Section labelledBy="facts-h" tone="raised">
              <SectionHeader
                id="facts-h"
                eyebrow="The studio, factually"
                title="What we can say without rounding up"
                intro="Including the figure most agency sites leave out."
                align="center"
              />
              <div className="mt-12">
                <StatsStrip stats={aboutStats} columns={4} />
              </div>
            </Section>

            {/* 5 — story */}
            <Section labelledBy="story-h">
              <SectionHeader
                id="story-h"
                eyebrow="How we got here"
                title="A position arrived at by elimination"
                intro="No founding myth, and no dates we would have to keep correcting. This is the sequence of decisions that produced the studio as it works today."
              />
              <ol data-stagger className="mt-12 grid gap-5 lg:grid-cols-5">
                {story.map((s, i) => (
                  <GlassCard key={s.title} as="li" data-stagger-item material="thin" className="flex flex-col">
                    <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                    {s.meta && (
                      <p className="mt-3 font-mono text-eyebrow uppercase text-accent-soft">{s.meta}</p>
                    )}
                    <h3 className="mt-2 font-display text-xl font-medium leading-tight text-text">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
                  </GlassCard>
                ))}
              </ol>
            </Section>

            {/* 6 — the method */}
            <Section id="process" labelledBy="method-h" tone="raised">
              <SectionHeader
                id="method-h"
                eyebrow="The method"
                title="Six phases, and the artefact each one hands over"
                intro="The same six phases on every engagement. What changes is how long each takes, not whether it happens."
              />
              <div className="mt-12">
                <Timeline phases={processPhases} label="Delivery phases" variant="center" />
              </div>
            </Section>

            {/* 7 — what we will not take on */}
            <Section labelledBy="no-h">
              <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                <SectionHeader
                  id="no-h"
                  eyebrow="Where we stop"
                  title="Work we turn down"
                  intro="Published so you can disqualify us in thirty seconds rather than on the third call. Some of these are commercial preferences; the last three are not negotiable."
                />
                <ul data-stagger className="space-y-3">
                  {notForUs.map((item) => (
                    <li
                      key={item}
                      data-stagger-item
                      className="flex items-start gap-4 rounded-2xl border border-line bg-raise px-5 py-4"
                    >
                      <X aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger" />
                      <span className="leading-relaxed text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Section>

            {/* 8 — the stack */}
            <Section labelledBy="stack-h" tight tone="raised">
              <SectionHeader
                id="stack-h"
                eyebrow="What we build with"
                title="Boring tools, chosen on purpose"
                intro="We pick technology your next engineer will already know. Novelty is a cost that gets paid after we leave."
                align="center"
              />
              <div className="mt-10">
                <LogoStrip items={stackLogos} label="Technologies AsNexa builds with" columns={5} />
              </div>
            </Section>

            {/* 9 — the people, honestly */}
            <Section labelledBy="people-h">
              <div className="grid items-center gap-12 lg:grid-cols-2">
                <div className="grid grid-cols-2 gap-4">
                  <KitImage
                    slot={{ photoKey: "about-studio", alt: "A small studio workspace with desks, plants and daylight" }}
                    sizes="(min-width: 1024px) 24vw, 45vw"
                    className="aspect-[3/4] rounded-glass"
                  />
                  <KitImage
                    slot={{ photoKey: "about-team", alt: "Colleagues standing at a whiteboard mid-discussion" }}
                    sizes="(min-width: 1024px) 24vw, 45vw"
                    className="mt-10 aspect-[3/4] rounded-glass"
                  />
                </div>
                <div>
                  <SectionHeader
                    id="people-h"
                    eyebrow="The people"
                    title="No invented bios on this page"
                    intro="Team pages are where studio websites quietly start making things up: stock portraits, titles nobody holds, a headcount from two years ago."
                  />
                  <p className="mt-6 leading-relaxed text-muted">
                    So here is what is true instead. You will meet the people who will actually do the work in the first
                    conversation, not an account manager who hands you over afterwards. The person accountable for the
                    engagement stays accountable for it through handover. And the two photographs beside this paragraph
                    are stock images chosen for mood — they are not our team, our office or our clients, and they are
                    labelled that way in the alt text and in the asset manifest.
                  </p>
                  <p className="mt-4 leading-relaxed text-muted">
                    When we publish real profiles, they will be real people with real names who have agreed to appear.
                  </p>
                </div>
              </div>
            </Section>

            {/* 10 — related pages */}
            <Section labelledBy="related-h" tone="raised" tight>
              <SectionHeader id="related-h" eyebrow="Keep reading" title="Related pages" />
              <ul data-stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {relatedLinks.map((l) => (
                  <GlassCard key={l.label} as="li" data-stagger-item material="thin" interactive lift={!l.badge}>
                    {l.badge ? (
                      <div>
                        <p className="font-display text-lg font-medium text-text">{l.label}</p>
                        <p className="mt-1 text-sm text-faint">{l.hint}</p>
                        <span className="mt-3 inline-flex rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-faint">
                          {l.badge}
                        </span>
                      </div>
                    ) : (
                      <Link href={l.href} className="block">
                        <p className="font-display text-lg font-medium text-text">{l.label}</p>
                        <p className="mt-1 text-sm text-faint">{l.hint}</p>
                        <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent-soft">
                          Open <span aria-hidden="true">→</span>
                        </span>
                      </Link>
                    )}
                  </GlassCard>
                ))}
              </ul>
            </Section>

            {/* 11 — FAQ */}
            <Faq
              items={aboutFaqs}
              id="about-faq"
              eyebrow="About the studio"
              title="Questions about us, not the technology"
              tone="base"
            />

            {/* 12 — closing CTA */}
            <CTABand
              id="about-cta"
              title={aboutCta.title}
              accent={aboutCta.accent}
              body={aboutCta.body}
              primary={aboutCta.primary}
              secondary={aboutCta.secondary}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
