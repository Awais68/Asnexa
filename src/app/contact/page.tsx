import type { Metadata } from "next";
import { Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { company } from "@/content/site";
import {
  CTABand,
  Faq,
  FaqJsonLd,
  GlassCard,
  GlassNav,
  MotionProvider,
  Section,
  SectionHeader,
  SiteFooter,
  SvgDefs,
  Timeline,
} from "@/components/kit";
import { icon } from "@/components/kit/icons";
import { ArchetypeA } from "@/components/archetypes";
import { StartProject } from "@/components/sections/StartProject";
import {
  contactCta,
  contactFaqs,
  contactHero,
  conversationShape,
  engagements,
  nextSteps,
  responseBadge,
} from "@/content/pages/contact";

const title = `Contact & book a call | ${company.name}`;
const description =
  "Book a thirty-minute call about one workflow. Build a structured project brief in your browser, and get an honest answer on whether applied AI is the right tool for the job.";

export const metadata: Metadata = {
  title,
  description,
  alternates: company.siteUrl ? { canonical: "/contact" } : undefined,
  openGraph: { title, description },
};

/** The channels that actually exist, stated as what they are. */
function Channels() {
  return (
    <ul data-stagger className="grid gap-4 md:grid-cols-3">
      <GlassCard as="li" data-stagger-item material="thin">
        <MessageSquare aria-hidden="true" className="size-6 text-accent" />
        <h3 className="mt-4 font-display text-xl font-medium text-text">The brief builder</h3>
        <p className="mt-2 leading-relaxed text-muted">
          The route we would pick. It runs in your browser, sends nothing anywhere, and produces the exact text we
          want to read.
        </p>
        <p className="mt-3 font-mono text-eyebrow uppercase text-accent-soft">Available now · on this page</p>
      </GlassCard>

      <GlassCard as="li" data-stagger-item material="thin">
        <Mail aria-hidden="true" className="size-6 text-accent" />
        <h3 className="mt-4 font-display text-xl font-medium text-text">Email</h3>
        {company.contactEmail ? (
          <>
            <p className="mt-2 leading-relaxed text-muted">
              Paste your brief in and send it. A person reads it — there is no routing rule in between.
            </p>
            <a
              href={`mailto:${company.contactEmail}`}
              className="mt-3 inline-block font-mono text-sm text-accent-soft underline-offset-4 hover:underline"
            >
              {company.contactEmail}
            </a>
          </>
        ) : (
          <>
            <p className="mt-2 leading-relaxed text-muted">
              A published enquiry inbox is being set up. We are not printing an address here before it is monitored,
              because an unanswered inbox is worse than none.
            </p>
            <p className="mt-3 font-mono text-eyebrow uppercase text-faint">Not published yet</p>
          </>
        )}
      </GlassCard>

      <GlassCard as="li" data-stagger-item material="thin">
        <ShieldCheck aria-hidden="true" className="size-6 text-accent" />
        <h3 className="mt-4 font-display text-xl font-medium text-text">Under an NDA</h3>
        <p className="mt-2 leading-relaxed text-muted">
          We will sign yours rather than insisting on ours. Send it with the brief and we will return it before the
          call rather than after it.
        </p>
        <p className="mt-3 font-mono text-eyebrow uppercase text-accent-soft">Standard · no fee</p>
      </GlassCard>
    </ul>
  );
}

/**
 * Contact / book a call — archetype A, split hero plus a sticky scroll story.
 *
 * Eleven sections: split hero, how to reach us, the shape of the conversation
 * (the sticky story, with the floated circular badge — clip-path technique 1),
 * the brief builder, what happens next, engagement shapes, what we need from
 * you, privacy, FAQ and the closing CTA.
 *
 * Its neighbours in the Company nav group are About (archetype E) and Careers
 * (archetype B), so no two adjacent pages share a layout.
 */
export default function ContactPage() {
  return (
    <>
      <FaqJsonLd items={contactFaqs} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            {/* 1 + 2 — split hero, then the sticky story with the floated
                   circular stat badge (clip-path technique 1) */}
            <ArchetypeA hero={contactHero} story={conversationShape} badge={responseBadge} />

            {/* 3 — the channels that exist */}
            <Section labelledBy="channels-h" tone="raised">
              <SectionHeader
                id="channels-h"
                eyebrow="How to reach us"
                title="Three routes, and what each one actually does"
                intro="Listed with their real status. We would rather show you an empty slot than a channel nobody is watching."
              />
              <div className="mt-12">
                <Channels />
              </div>
            </Section>

            {/* 4 — the brief builder itself (phase-one section, token-driven) */}
            <StartProject />

            {/* 5 — what happens next */}
            <Section id="next" labelledBy="next-h" tone="raised">
              <SectionHeader
                id="next-h"
                eyebrow="What happens next"
                title="From your brief to a kick-off, in five steps"
                intro="With the timing we hold ourselves to at each one. If we are going to miss one of these, you will hear it before the deadline rather than after."
              />
              <div className="mt-12">
                <Timeline phases={nextSteps} label="What happens after you send a brief" variant="center" />
              </div>
            </Section>

            {/* 6 — engagement shapes */}
            <Section labelledBy="shapes-h">
              <SectionHeader
                id="shapes-h"
                eyebrow="Engagement shapes"
                title="Four ways this usually starts"
                intro="If you are not sure which one fits, say so in the brief — picking the right shape is part of the first conversation, not a prerequisite for it."
              />
              <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2">
                {engagements.map((e) => {
                  const Ico = icon(e.icon);
                  return (
                    <GlassCard key={e.title} as="li" data-stagger-item interactive lift>
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line-strong bg-raise text-accent">
                          <Ico aria-hidden="true" className="size-5" />
                        </span>
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-faint">{e.meta}</span>
                      </div>
                      <h3 className="mt-5 font-display text-d3 font-medium leading-tight text-text">{e.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{e.body}</p>
                    </GlassCard>
                  );
                })}
              </ul>
            </Section>

            {/* 7 — what to bring */}
            <Section labelledBy="bring-h" tone="raised">
              <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
                <SectionHeader
                  id="bring-h"
                  eyebrow="Before the call"
                  title="Three things worth preparing"
                  intro="None of them are required. All three make the first thirty minutes considerably more useful than a conversation about capabilities."
                />
                <ol data-stagger className="space-y-4">
                  {[
                    {
                      t: "One real example, end to end",
                      b: "A single case as it actually happened, including the part where someone had to chase a colleague. Redact the names; keep the mess.",
                    },
                    {
                      t: "Who decides, and who is accountable",
                      b: "The person who signs off on the output today. If nobody does, that is the most useful thing we will learn in the call.",
                    },
                    {
                      t: "The systems it touches",
                      b: "Names and rough versions of the CRM, telephony, ticketing or ERP involved, and whether anyone has API access to them.",
                    },
                  ].map((x, i) => (
                    <li key={x.t} data-stagger-item className="flex gap-5 rounded-2xl border border-line bg-raise p-5">
                      <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="font-display text-lg font-medium text-text">{x.t}</h3>
                        <p className="mt-1.5 leading-relaxed text-muted">{x.b}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Section>

            {/* 8 — what we do with what you send */}
            <Section labelledBy="privacy-h">
              <div className="shell-narrow mx-auto">
                <SectionHeader
                  id="privacy-h"
                  eyebrow="What we do with it"
                  title="Your brief is not lead data"
                  intro="Stated here because the practice is unusual enough to be worth writing down."
                  align="center"
                />
                <GlassCard padding="lg" radius="lg" className="mt-10">
                  <ul className="space-y-4 leading-relaxed text-muted">
                    <li className="flex gap-3">
                      <span aria-hidden="true" className="accent-dot mt-2.5 size-2 shrink-0 rounded-full" />
                      The builder on this page stores nothing and transmits nothing. Close the tab and it is gone.
                    </li>
                    <li className="flex gap-3">
                      <span aria-hidden="true" className="accent-dot mt-2.5 size-2 shrink-0 rounded-full" />
                      Anything you do send us is read by the people who would do the work, and is not added to a
                      marketing list or a CRM sequence.
                    </li>
                    <li className="flex gap-3">
                      <span aria-hidden="true" className="accent-dot mt-2.5 size-2 shrink-0 rounded-full" />
                      We do not use your brief as a worked example, in a pitch or anywhere else, without asking you
                      first.
                    </li>
                    <li className="flex gap-3">
                      <span aria-hidden="true" className="accent-dot mt-2.5 size-2 shrink-0 rounded-full" />
                      {company.privacyPolicyUrl ? (
                        <>
                          The full policy is at{" "}
                          <a href={company.privacyPolicyUrl} className="text-accent-soft underline underline-offset-4">
                            our privacy policy
                          </a>
                          .
                        </>
                      ) : (
                        <>A formal privacy policy is in preparation; until it is published, the four lines above are the commitment.</>
                      )}
                    </li>
                  </ul>
                </GlassCard>
              </div>
            </Section>

            {/* 9 — FAQ */}
            <Faq
              items={contactFaqs}
              id="contact-faq"
              eyebrow="Before you write"
              title="Questions about getting in touch"
              tone="raised"
            />

            {/* 10 — closing CTA */}
            <CTABand
              id="contact-cta"
              title={contactCta.title}
              accent={contactCta.accent}
              body={contactCta.body}
              primary={contactCta.primary}
              secondary={contactCta.secondary}
              footnote={contactCta.footnote}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
