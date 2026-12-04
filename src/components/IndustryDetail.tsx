"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Industry } from "@/content/types";
import type { PhotoRecord } from "@/lib/photos";
import { Photo } from "./Photo";
import { Logo } from "./Logo";
import { Icon } from "./ui/Icon";
import { CtaButton } from "./ui/CtaButton";

export function IndustryDetail({ industry, photo }: { industry: Industry; photo: PhotoRecord | null }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 48, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((wrap) => {
          const items = wrap.querySelectorAll<HTMLElement>("[data-stagger-item]");
          gsap.fromTo(
            items,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: { trigger: wrap, start: "top 82%", once: true },
            },
          );
        });
        const shape = root.current?.querySelector<HTMLElement>("[data-shape-float]");
        if (shape) {
          gsap.to(shape, { y: -14, rotation: 3, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut" });
        }
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const { palette } = industry;
  const metrics = industry.metrics ?? [];
  const capabilities = industry.capabilities ?? [];
  const outcomes = industry.outcomes ?? [];

  return (
    <div ref={root} className="theme-dark bg-[#0d1020] text-white">
      {/* The hero itself is the shared carousel hero, rendered by the page
          (a server component) so the first slide ships in the initial HTML.
          What stays here is this page's own header and the use-case panel that
          used to float inside that hero. */}
      <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-10">
        <Link href="/" aria-label="AsNexa Technologies home" className="rounded-lg">
          <Logo tone="light" />
        </Link>
        <Link
          href="/#industries"
          className="glass-dark inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white transition-colors hover:bg-white/15"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All industries
        </Link>
      </header>

      <section aria-label={`${industry.name} at a glance`} className="relative z-10 mx-auto max-w-7xl px-5 py-12 sm:px-10">
        <div className="glass-dark rounded-[2rem] p-6 sm:p-8" data-reveal>
          <div className="flex items-center gap-3">
            <span
              className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/10"
              style={{ color: palette.from }}
            >
              <Icon name={industry.icon} className="size-6" />
            </span>
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-white/55">Use case</p>
              <p className="font-display text-xl font-medium">{industry.useCase.title}</p>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-white/72">{industry.useCase.description}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3" data-stagger>
            {metrics.map((m) => (
              <div
                key={m.label}
                data-stagger-item
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center"
              >
                <div className="font-display text-2xl font-semibold" style={{ color: palette.from }}>
                  {m.value}
                </div>
                <div className="mt-1 text-[0.72rem] leading-snug text-white/60">{m.label}</div>
              </div>
            ))}
          </div>
          {industry.guardrail && (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-white/65">
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-emerald-300" />
              <span>{industry.guardrail}</span>
            </div>
          )}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-raise" />
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div data-reveal className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-lilac">Capabilities</p>
            <h2 className="mt-3 font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl">
              Built for {industry.name.toLowerCase()} workflows.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/65">
              Practical AI systems designed around real operational needs, with human oversight where it matters.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3" data-stagger>
            {capabilities.map((cap) => (
              <article
                key={cap.title}
                data-stagger-item
                className="glass-dark group relative overflow-hidden rounded-[1.75rem] p-7 transition-transform duration-300 hover:-translate-y-1"
              >
                <div
                  className="absolute -right-8 -top-8 size-28 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-35"
                  style={{ background: palette.accent }}
                />
                <span
                  className="inline-flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]"
                  style={{ color: palette.from }}
                >
                  <Icon name={cap.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium">{cap.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{cap.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLIP-PATH SHAPE SECTION */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-10 lg:grid-cols-2">
          <div data-reveal className="relative">
            {/* Decorative clip-path shape with matching shape-outside for text wrap demo in content */}
            <div className="relative mx-auto max-w-[34rem]">
              <div
                data-shape-float
                className="absolute -left-6 -top-6 size-32 rounded-full opacity-30 blur-xl"
                style={{ background: palette.accent }}
              />
              <div
                className="relative overflow-hidden rounded-[2rem] border border-white/10"
                style={{
                  clipPath: "polygon(6% 0%, 100% 0%, 94% 100%, 0% 100%)",
                }}
              >
                {photo ? (
                  <div className="relative aspect-[4/3]">
                    <Photo photo={photo} sizes="(min-width:1024px) 40vw, 100vw" alt="" />
                    <div className="absolute inset-0 bg-scrim" />
                  </div>
                ) : (
                  <div className="aspect-[4/3]" style={{ background: palette.from }} />
                )}
              </div>
              {/* Inverted clip-path accent panel */}
              <div
                className="absolute -bottom-5 -right-3 hidden h-28 w-40 border border-white/15 bg-white/[0.06] backdrop-blur sm:block"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 14% 100%, 0 72%)" }}
                aria-hidden="true"
              >
                <div className="flex h-full items-center justify-center px-4 text-center font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/70">
                  AI-Powered<br />{industry.name}
                </div>
              </div>
            </div>
          </div>

          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-lilac">Why it matters</p>
            <h2 className="mt-3 font-display text-[2rem] font-medium leading-[1.1] tracking-[-0.02em] sm:text-4xl">
              Operational clarity, <span className="italic text-lilac-2">built in</span>.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-white/68">
              <p>
                We design AI systems that fit into your existing {industry.name.toLowerCase()} operations—not around them.
                Every workflow is mapped, guarded, and connected to the tools your team already uses.
              </p>
              {/* Shape-outside decorative float for text wrap */}
              <div className="hidden sm:block">
                <div
                  aria-hidden="true"
                  className="float-left mr-5 mb-3 h-36 w-36"
                  style={{
                    shapeOutside: "circle(50%)",
                    clipPath: "circle(50%)",
                    background: `${palette.from}cc`,
                  }}
                />
                <p>
                  From first contact to resolution, our agents handle the repetitive work with consistency and speed,
                  while your specialists focus on decisions that require human judgment, empathy, and domain expertise.
                </p>
              </div>
              <p className="sm:hidden">
                From first contact to resolution, our agents handle repetitive work with speed, while your specialists
                focus on decisions that require human judgment and expertise.
              </p>
            </div>
            <ul className="mt-8 space-y-3" data-stagger>
              {outcomes.map((o) => (
                <li key={o} data-stagger-item className="flex items-start gap-3 text-sm text-white/80">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" style={{ color: palette.from }} />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROCESS / CTA */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 bg-raise" />
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div data-reveal className="glass-dark relative overflow-hidden rounded-[2rem] p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full blur-3xl"
              style={{ background: `${palette.accent}33` }}
            />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-lilac">Next step</p>
                <h2 className="mt-3 font-display text-[2rem] font-medium leading-[1.1] tracking-[-0.02em] sm:text-4xl">
                  Ready to build for {industry.name}?
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/68">
                  We&apos;ll map your workflow, identify high-impact automation opportunities, and propose a practical first phase.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <CtaButton href="/#start" tone="light">Start a Project</CtaButton>
                <Link
                  href="/#industries"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/20 px-7 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  View all industries
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
