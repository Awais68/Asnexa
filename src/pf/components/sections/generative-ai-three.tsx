"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { genaiHero, genaiModels } from "@/pf/data/generative-ai";
import { Button } from "@/pf/components/ui/button";
import { GsapReveal, GsapWords, GsapCounter, Magnetic } from "@/pf/components/motion/gsap-fx";
import { openConsultation } from "@/pf/lib/consultation";
import { prefersReducedMotion } from "@/pf/lib/reduced-motion";

const GenaiCore = dynamic(() => import("@/pf/components/three/genai-core"), {
  ssr: false,
});

/** Splits "3+" / "100%" into the number GSAP counts and the suffix it keeps. */
function splitStat(value: string) {
  const match = value.match(/^([\d.]+)(.*)$/);
  if (!match) return { number: null as number | null, suffix: value };
  return { number: Number(match[1]), suffix: match[2] };
}

export function GenerativeAIHero() {
  const shellRef = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia("(max-width: 640px)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only media/motion check; must run after hydration
    setWebgl(true);
  }, []);

  return (
    <section
      ref={shellRef}
      className="bg-dot-grid relative overflow-hidden pt-36 pb-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--color-accent)]/10 via-transparent to-transparent" />
      {webgl && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] opacity-80 lg:block"
        >
          <GenaiCore />
        </div>
      )}

      <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <div>
            <GsapReveal y={14}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  {genaiHero.eyebrow}
                </span>
              </span>
            </GsapReveal>

            <GsapWords
              as="h1"
              text={genaiHero.title}
              highlight="production, not for the demo"
              className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl"
            />

            <GsapReveal y={18} delay={0.1}>
              <p className="mt-6 max-w-xl text-[var(--color-text-muted)]">
                {genaiHero.description}
              </p>
            </GsapReveal>

            <GsapReveal y={18} delay={0.16}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Magnetic>
                  <Button size="lg" onClick={() => openConsultation("genai-hero")}>
                    Book a consultation
                  </Button>
                </Magnetic>
                <Link href="#genai-services">
                  <Button variant="outline" size="lg">
                    See what I build <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </GsapReveal>

            <GsapReveal y={20} delay={0.22}>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4">
                {genaiHero.stats.map((stat) => {
                  const { number, suffix } = splitStat(stat.value);
                  return (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-4"
                    >
                      <dt className="sr-only">{stat.label}</dt>
                      <dd className="font-display text-2xl font-semibold text-[var(--color-text)]">
                        {number === null ? (
                          stat.value
                        ) : (
                          <GsapCounter value={number} suffix={suffix} />
                        )}
                      </dd>
                      <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-[var(--color-text-faint)]">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </dl>
            </GsapReveal>
          </div>

          <GsapReveal y={30} delay={0.12} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              <Image
                src={genaiHero.image}
                alt={genaiHero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)]/85 via-transparent to-transparent" />
            </div>
          </GsapReveal>
        </div>

        {/* Model strip */}
        <GsapReveal y={16} delay={0.1}>
          <div className="mt-16 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-6 py-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
              Models & infrastructure I build on
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
              {genaiModels.map((model) => (
                <li key={model.name}>
                  <p className="font-display text-sm font-semibold">{model.name}</p>
                  <p className="mt-0.5 text-xs text-[var(--color-text-faint)]">
                    {model.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
