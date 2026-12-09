import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { MapPin } from "lucide-react";
import { company } from "@/content/site";
import {
  Button,
  CTABand,
  Faq,
  FaqJsonLd,
  GlassCard,
  GlassNav,
  KitImage,
  MotionProvider,
  Section,
  SectionHeader,
  SiteFooter,
  StatsStrip,
  SvgDefs,
  Timeline,
} from "@/components/kit";
import { icon } from "@/components/kit/icons";
import { ArchetypeB } from "@/components/archetypes";
import {
  careersCta,
  careersFaqs,
  careersHero,
  careersStats,
  careersTiles,
  hiringProcess,
  roles,
  whatWeOffer,
} from "@/content/pages/careers";

/** The root layout's title template appends the brand to <title>; og/twitter titles need it spelled out. */
const pageTitle = "Careers at an Applied AI Studio";
const title = `${pageTitle} | ${company.name}`;
const description =
  "Three open roles at a small, remote applied AI studio. A paid four-hour exercise, a paid trial week before any offer, and a reply within five working days.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/company/careers" },
  ...socialMetadata("/company/careers", title, description),
};

/**
 * Careers — archetype B, the bento grid hero.
 *
 * Eleven sections: bento hero, how we are different to work at, the open
 * roles, the pipeline roles, what we offer, the hiring process, the figures,
 * what we look for, remote working, FAQ and the closing CTA.
 *
 * Its Company-group neighbours are How We Work and Contact (archetype A);
 * About, two away, is archetype E. The other B page, Case snapshots, sits in
 * a different nav group, so no two adjacent pages share a layout.
 */
export default function CareersPage() {
  const open = roles.filter((r) => r.status === "open");
  const pipeline = roles.filter((r) => r.status === "pipeline");

  return (
    <>
      <FaqJsonLd items={careersFaqs} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            {/* 1 — bento hero (clip-path technique 3 on one tile) */}
            <ArchetypeB hero={careersHero} tiles={careersTiles} />

            {/* 2 — the honest framing */}
            <Section labelledBy="honest-h" tone="raised" tight>
              <div className="shell-narrow mx-auto">
                <SectionHeader
                  id="honest-h"
                  eyebrow="Before you read the roles"
                  title="Three are open. Two are not."
                  align="center"
                />
                <GlassCard padding="lg" radius="lg" className="mt-10">
                  <p className="leading-relaxed text-muted">
                    &ldquo;Open&rdquo; on this page means we have the work, the budget and the capacity to run a
                    process now. Two further roles are marked as pipeline: we expect to need them, we are glad to talk
                    early, and there is no live process behind them today. Nothing here is a speculative advert to
                    collect CVs against, which is why the list is short.
                  </p>
                </GlassCard>
              </div>
            </Section>

            {/* 3 — open roles */}
            <Section id="roles" labelledBy="open-h">
              <SectionHeader
                id="open-h"
                eyebrow="Open now"
                title="Three roles we can interview for this month"
                intro="Each one owns a workflow end to end. If you want a narrow brief and a long backlog, these will frustrate you."
              />
              <ul data-stagger className="mt-12 space-y-5">
                {open.map((r) => (
                  <GlassCard key={r.title} as="li" data-stagger-item interactive lift padding="lg">
                    <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="rounded-full bg-accent-2 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-on-accent">
                            Open
                          </span>
                          <span className="font-mono text-xs uppercase tracking-[0.14em] text-faint">{r.team}</span>
                        </div>
                        <h3 className="mt-4 font-display text-d3 font-medium leading-tight text-text">{r.title}</h3>
                        <p className="mt-3 leading-relaxed text-muted">{r.summary}</p>
                      </div>
                      <div className="flex flex-col justify-between gap-5 border-line lg:border-l lg:pl-6">
                        <dl className="space-y-3 text-sm">
                          <div>
                            <dt className="font-mono text-eyebrow uppercase text-accent-soft">Location</dt>
                            <dd className="mt-1 flex items-start gap-2 text-muted">
                              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-faint" />
                              {r.location}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-eyebrow uppercase text-accent-soft">Commitment</dt>
                            <dd className="mt-1 text-muted">{r.commitment}</dd>
                          </div>
                        </dl>
                        <Button href="/contact" size="sm">
                          Apply for this role
                        </Button>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </ul>
            </Section>

            {/* 4 — pipeline roles */}
            <Section labelledBy="pipeline-h" tone="raised">
              <SectionHeader
                id="pipeline-h"
                eyebrow="Not open yet"
                title="Two we expect to need"
                intro="Listed so you can register interest early, not so we can collect applications against a role that does not exist. There is no process behind these today."
              />
              <ul data-stagger className="mt-12 grid gap-5 lg:grid-cols-2">
                {pipeline.map((r) => (
                  <GlassCard key={r.title} as="li" data-stagger-item material="thin">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-notice/40 bg-notice/10 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-notice">
                        In the pipeline
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-faint">{r.team}</span>
                    </div>
                    <h3 className="mt-4 font-display text-d3 font-medium leading-tight text-text">{r.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{r.summary}</p>
                    <p className="mt-5 text-sm text-faint">
                      {r.location} · {r.commitment}
                    </p>
                  </GlassCard>
                ))}
              </ul>
            </Section>

            {/* 5 — what we offer */}
            <Section labelledBy="offer-h">
              <SectionHeader
                id="offer-h"
                eyebrow="What we offer"
                title="Four things that are actually in place"
                intro="Not a benefits page. These are the four that are true today; when there are more, there will be more listed."
              />
              <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {whatWeOffer.map((w) => {
                  const Ico = icon(w.icon);
                  return (
                    <GlassCard key={w.title} as="li" data-stagger-item interactive>
                      <Ico aria-hidden="true" className="size-6 text-accent" />
                      <h3 className="mt-4 font-display text-xl font-medium leading-tight text-text">{w.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{w.body}</p>
                    </GlassCard>
                  );
                })}
              </ul>
            </Section>

            {/* 6 — the hiring process */}
            <Section id="hiring" labelledBy="hiring-h" tone="raised">
              <SectionHeader
                id="hiring-h"
                eyebrow="How we hire"
                title="Five steps, two of them paid"
                intro="With the time each one costs you. If we are going to take five hours of your time, you should know that before the first call rather than after the third."
              />
              <div className="mt-12">
                <Timeline phases={hiringProcess} label="Hiring process" variant="center" />
              </div>
            </Section>

            {/* 7 — figures */}
            <Section labelledBy="hire-stats-h">
              <SectionHeader
                id="hire-stats-h"
                eyebrow="Commitments"
                title="Four numbers you can hold us to"
                align="center"
              />
              <div className="mt-12">
                <StatsStrip stats={careersStats} columns={4} />
              </div>
            </Section>

            {/* 8 — what we look for */}
            <Section labelledBy="look-h" tone="raised">
              <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <SectionHeader
                    id="look-h"
                    eyebrow="What we look for"
                    title="Five habits that matter more than a stack"
                    intro="None of them are things you can revise for, which is rather the point."
                  />
                  <ol data-stagger className="mt-10 space-y-3">
                    {[
                      "You can describe something you built that did not work, and what you learned without being defensive about it.",
                      "You write clearly. Not elegantly — clearly, in a way a client can act on.",
                      "You ask what the failure mode is before you ask what the stack is.",
                      "You are comfortable telling a client that the thing they asked for is the wrong thing.",
                      "You finish. The last ten per cent — the runbook, the handover, the edge case — is the part you do not skip.",
                    ].map((t, i) => (
                      <li
                        key={t}
                        data-stagger-item
                        className="flex gap-5 rounded-2xl border border-line bg-raise p-5"
                      >
                        <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                        <p className="leading-relaxed text-muted">{t}</p>
                      </li>
                    ))}
                  </ol>
                </div>
                <KitImage
                  slot={{
                    photoKey: "careers-remote",
                    alt: "Two people working on laptops at a long table beside a sunlit window",
                  }}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5] rounded-glass-lg lg:sticky lg:top-28"
                />
              </div>
            </Section>

            {/* 9 — remote working, specifically */}
            <Section labelledBy="remote-h">
              <div className="shell-narrow mx-auto">
                <SectionHeader
                  id="remote-h"
                  eyebrow="Remote, specifically"
                  title="What remote means here"
                  intro="Because the word covers four different arrangements and only one of them is ours."
                  align="center"
                />
                <GlassCard padding="lg" radius="lg" className="mt-10">
                  <ul className="space-y-4 leading-relaxed text-muted">
                    <li className="flex gap-3">
                      <span aria-hidden="true" className="accent-dot mt-2.5 size-2 shrink-0 rounded-full" />
                      No office, anywhere. There is no headquarters you are quietly expected to visit.
                    </li>
                    <li className="flex gap-3">
                      <span aria-hidden="true" className="accent-dot mt-2.5 size-2 shrink-0 rounded-full" />
                      A four-hour overlap window with your engagement team, agreed at the start and respected. Outside
                      it, asynchronous.
                    </li>
                    <li className="flex gap-3">
                      <span aria-hidden="true" className="accent-dot mt-2.5 size-2 shrink-0 rounded-full" />
                      Client calls happen in that window. You will be on them, and that is not negotiable for an
                      engineer here.
                    </li>
                    <li className="flex gap-3">
                      <span aria-hidden="true" className="accent-dot mt-2.5 size-2 shrink-0 rounded-full" />
                      We do not track hours, screens or keystrokes, and we are not going to start.
                    </li>
                  </ul>
                </GlassCard>
              </div>
            </Section>

            {/* 10 — FAQ */}
            <Faq
              items={careersFaqs}
              id="careers-faq"
              eyebrow="Before you write"
              title="Questions about working here"
              tone="raised"
            />

            {/* 11 — closing CTA */}
            <CTABand
              id="careers-cta"
              title={careersCta.title}
              accent={careersCta.accent}
              body={careersCta.body}
              primary={careersCta.primary}
              secondary={careersCta.secondary}
              footnote={careersCta.footnote}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
