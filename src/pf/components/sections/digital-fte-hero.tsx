"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { fteHero } from "@/pf/data/digital-fte";
import { Button } from "@/pf/components/ui/button";
import {
  GsapReveal,
  GsapWords,
  GsapCounter,
  Magnetic,
} from "@/pf/components/motion/gsap-fx";
import { openConsultation } from "@/pf/lib/consultation";
import { prefersReducedMotion } from "@/pf/lib/reduced-motion";

const FteWorkforce = dynamic(() => import("@/pf/components/three/fte-workforce"), {
  ssr: false,
});

/** Splits "24/7" / "12+" into the part GSAP can count and the part it keeps. */
function splitStat(value: string) {
  const match = value.match(/^(\d+(?:\.\d+)?)(\D.*)?$/);
  if (!match) return { number: null as number | null, suffix: value };
  return { number: Number(match[1]), suffix: match[2] ?? "" };
}

export function DigitalFteHero() {
  const [webgl, setWebgl] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (window.matchMedia("(max-width: 640px)").matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only media/motion check; must run after hydration
    setWebgl(true);
  }, []);

  return (
    <section
      ref={shellRef}
      className="bg-aurora relative overflow-hidden pt-36 pb-20"
    >
      {webgl && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[54%] opacity-80 lg:block"
        >
          <FteWorkforce />
        </div>
      )}

      <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
          <div>
            <GsapReveal y={14}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-4 py-1.5">
                <span className="status-dot h-1.5 w-1.5 rounded-full bg-[var(--color-online)]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  {fteHero.eyebrow}
                </span>
              </span>
            </GsapReveal>

            <GsapWords
              as="h1"
              text={fteHero.title}
              highlight="clocks in and never clocks out"
              className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl"
            />

            <GsapReveal y={18} delay={0.1}>
              <p className="mt-6 max-w-xl text-[var(--color-text-muted)]">
                {fteHero.description}
              </p>
            </GsapReveal>

            <GsapReveal y={18} delay={0.16}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Magnetic>
                  <Button size="lg" onClick={() => openConsultation("fte-hero")}>
                    Scope your first Digital FTE
                  </Button>
                </Magnetic>
                <Link href="#fte-roles">
                  <Button variant="outline" size="lg">
                    See the roles <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </GsapReveal>

            <GsapReveal y={20} delay={0.22}>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4">
                {fteHero.stats.map((stat) => {
                  const { number, suffix } = splitStat(stat.value);
                  return (
                    <div
                      key={stat.label}
                      className="card-glow rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 p-4"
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
            {/* Two real screenshots of the running product: the wide console on
                top, the full operations page peeking out behind it. */}
            <div className="relative pb-16 sm:pb-20 lg:-mr-6 xl:-mr-10">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]">
                <Image
                  src={fteHero.image}
                  alt={fteHero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-top"
                />
                <figcaption className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
                  One role · scoped, permissioned, logged
                </figcaption>
              </div>

              <figure className="absolute bottom-0 left-4 hidden w-[22%] max-w-[190px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_18px_44px_-20px_rgba(0,0,0,0.9)] sm:left-6 sm:block">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={fteHero.photo.src}
                    alt={fteHero.photo.alt}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              </figure>

              <div className="absolute -bottom-0 right-4 w-[46%] max-w-[280px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_18px_44px_-20px_rgba(0,0,0,0.9)] sm:right-6">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={fteHero.imageSecondary}
                    alt={fteHero.imageSecondaryAlt}
                    fill
                    sizes="(max-width: 1024px) 45vw, 260px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </GsapReveal>
        </div>

        {/* Runtime strip */}
        <GsapReveal y={16} delay={0.1}>
          <div className="mt-16 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]/95 px-6 py-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
              Built on
            </p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-3">
              {fteHero.frameworks.map((name, i) => (
                <li key={name} className="flex items-center gap-3">
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-[var(--color-border)]"
                    />
                  )}
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]">
                    {name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
