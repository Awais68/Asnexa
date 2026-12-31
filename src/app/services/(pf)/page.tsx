import type { Metadata } from "next";
import { buildPageMetadata } from "@/pf/lib/seo";
import Link from "next/link";
import { Services } from "@/pf/components/sections/services";
import { ServicesHeroCollage } from "@/pf/components/sections/services-hero-collage";
import { AgentCapabilities } from "@/pf/components/sections/agent-capabilities";
import { WhatsDifferent } from "@/pf/components/sections/whats-different";
import { Products } from "@/pf/components/sections/products";
import { BlogMarquee } from "@/pf/components/sections/blog-marquee";
import { Process } from "@/pf/components/sections/process";
import { Faq } from "@/pf/components/sections/faq";
import { CtaBand } from "@/pf/components/cta-band";
import { Reveal } from "@/pf/components/reveal";
import { GradientText } from "@/pf/components/gradient-text";
import { Button } from "@/pf/components/ui/button";
import { profile } from "@/pf/data/site";

export const metadata: Metadata = buildPageMetadata({
  title: "AI, Automation & Software Services",
  description:
    "AI agents, Digital FTEs, voice agents, RAG chatbots, workflow automation and Next.js SaaS from AsNexa Technologies, scoped spec-first for teams worldwide.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      {/* Hero — centred on the same 1560px rail as the collage and every
          section below it, so heading, intro copy, and CTAs share one axis. */}
      <section className="bg-dot-grid relative overflow-hidden pt-32 pb-14">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--color-accent)]/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5">
                <span className="status-dot h-2 w-2 rounded-full bg-[var(--color-online)]" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  {profile.availability}
                </span>
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                <GradientText>Services</GradientText>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-balance text-[var(--color-text-muted)]">
                From autonomous agents to full SaaS builds: spec first, then
                shipped. Every engagement starts with a written spec you approve.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/contact#consultation-form" data-cta="services-hero-primary">
                  <Button size="lg">Get Your Project Done</Button>
                </Link>
                <Link href="/contact#consultation-form" data-cta="services-hero-book">
                  <Button variant="outline" size="lg">
                    Book a Free Consultation
                  </Button>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ServicesHeroCollage />

      <Services
        eyebrow="Every engagement"
        title="Every Engagement, Broken Down"
        gradientWord="Broken Down"
        description="Digital FTEs, AI agent systems, and Next.js SaaS products, built spec-first, so you know what you're getting before a line of code exists."
      />
      <Products />
      <AgentCapabilities />
      <WhatsDifferent />
      <Process />
      <Faq path="/services" />
      <BlogMarquee />
      <CtaBand />
    </>
  );
}
