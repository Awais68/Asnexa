"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ArrowRight, HeartPulse } from "lucide-react";
import { healthcareHero } from "@/content/pages/healthcare";
import { VitalsField } from "./VitalsField";
import { CELL_PATH, ECG_BEAT, s } from "./shapes";

const tone: Record<string, string> = {
  accent: "bg-accent",
  rose: "bg-[#ff6b8b]",
  mint: "bg-[#4fe3c1]",
};

/**
 * Healthcare hero. The server HTML is fully visible; GSAP only plays an
 * entrance for visitors with motion on, then hands over to slow drifts. Photos
 * arrive as server-rendered nodes so the photo manifest stays off the client
 * bundle.
 */
export function HealthHero({ background, inset }: { background: ReactNode; inset: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hh='eyebrow']", { y: 16, opacity: 0, duration: 0.6 })
          .from("[data-hh='word']", { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.035 }, "-=0.25")
          .from("[data-hh='trace']", { opacity: 0, scaleX: 0.4, transformOrigin: "left center", duration: 0.9 }, "-=0.6")
          .from("[data-hh='blob']", { scale: 0.55, opacity: 0, rotate: 10, duration: 1.1, ease: "back.out(1.5)" }, "-=0.7")
          .from("[data-hh='lead']", { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.8")
          .from("[data-hh='cta']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
          .from("[data-hh='chip']", { scale: 0.8, opacity: 0, y: 24, duration: 0.7, stagger: 0.16, ease: "back.out(1.7)" }, "-=0.5")
          .from("[data-hh='vitals']", { y: 30, opacity: 0, duration: 0.8 }, "-=0.5");

        gsap.utils.toArray<HTMLElement>("[data-hh='chip']").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 10 : -10, duration: 3.2 + i * 0.5, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 2 });
        });
        // The cell breathes: a slow scale, like a resting pulse.
        gsap.to("[data-hh='blob']", { scale: 1.03, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 2.2 });
        gsap.to("[data-hh='bg']", { scale: 1.08, xPercent: 2, ease: "none", duration: 24, yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = healthcareHero.title.split(" ");
  const accentFrom = words.length - healthcareHero.accentWords;

  return (
    <section
      ref={root}
      aria-labelledby="hc-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#050b18] pt-[calc(var(--header-h)+3.5rem)] pb-24 text-text sm:pb-32"
    >
      {/* The inline clipPath the cell uses; its path matches the external SVG
          that shape-outside reads. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="hc-cell-clip" clipPathUnits="objectBoundingBox">
            <path d={CELL_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-hh="bg" className="absolute inset-0 origin-center opacity-30 blur-[1px]">
          {background}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050b18] via-[#050b18]/85 to-[#050b18]/55" />
        <div className="ent-grid absolute inset-0 opacity-40" />
        <div className="absolute -left-40 top-10 size-[36rem] rounded-full bg-[#4fe3c1]/10 blur-[130px]" />
      </div>
      <div className="absolute inset-0 -z-10 hidden md:block">
        <VitalsField />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
        <div>
          <p
            data-hh="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#4fe3c1]"
          >
            <HeartPulse aria-hidden="true" className="size-3.5" />
            {healthcareHero.eyebrow}
          </p>

          <h1 id="hc-hero-title" className="mt-6 max-w-3xl font-display text-[2.4rem] font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl">
            {/* The space sits between the word masks: inside an inline-block a
                trailing space collapses and the words run together. */}
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span data-hh="word" className={`inline-block ${i >= accentFrom ? "bg-gradient-to-r from-[#4fe3c1] to-accent bg-clip-text text-transparent" : ""}`}>
                    {w}
                  </span>
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          {/* An ECG trace under the title: fades in, then the CSS loop draws it. */}
          <svg data-hh="trace" aria-hidden="true" viewBox="0 0 200 40" className={`mt-5 h-8 w-56 ${s.ecg}`} fill="none">
            <path pathLength="100" d={`M0,26 ${ECG_BEAT} ${ECG_BEAT}`} stroke="#4fe3c1" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>

          {/* Technique 5: an organic cell. shape-outside reads the external SVG,
              clip-path uses the inline clipPath above, same path, so the lead
              wraps exactly what you see. xl screens only. */}
          <div className="mt-6 max-w-[41rem]">
            <div data-hh="blob" className={s.blob} aria-hidden="true">
              <div className={s.blobInner}>{inset}</div>
            </div>
            <p data-hh="lead" className="text-lg leading-relaxed text-muted">
              {healthcareHero.lead}
            </p>
            <p data-hh="lead" className="mt-4 text-sm text-faint">
              {healthcareHero.note}
            </p>
          </div>

          <div className="clear-both mt-9 flex flex-wrap gap-3">
            <Link
              data-hh="cta"
              href="/#start"
              className="group inline-flex min-h-13 items-center gap-2 rounded-full bg-[#4fe3c1] px-7 font-semibold text-[#032b24] shadow-[0_18px_40px_-18px_rgb(79_227_193/0.75)] transition-transform hover:-translate-y-0.5"
            >
              Request a free consultation
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              data-hh="cta"
              href="#solutions"
              className="lglass inline-flex min-h-13 items-center rounded-full px-7 font-semibold text-text transition-colors hover:border-[var(--border-strong)]"
            >
              Explore our solutions
            </a>
          </div>
        </div>

        {/* Glass status chips around the helix: one shift's story. */}
        <div className="relative hidden min-h-[26rem] lg:block">
          <ol aria-label="Example: three things the software handled this shift">
            {healthcareHero.chips.map((c, i) => (
              <li
                key={c.label}
                data-hh="chip"
                className="lglass absolute flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-text"
                style={{ top: `${4 + i * 30}%`, left: i === 1 ? "-12%" : "26%" }}
              >
                <span className="relative flex size-2.5">
                  <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none ${tone[c.tone]}`} />
                  <span className={`relative inline-flex size-2.5 rounded-full ${tone[c.tone]}`} />
                </span>
                <span className="font-mono text-[0.78rem]">{c.label}</span>
              </li>
            ))}
          </ol>
          <div data-hh="vitals" aria-hidden="true" className="lglass absolute bottom-0 right-0 w-64 rounded-[1.5rem] p-4">
            <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.16em] text-faint">
              <span>HR · bed 12</span>
              <span className="text-[#4fe3c1]">72 bpm</span>
            </div>
            <svg viewBox="0 0 200 40" className={`mt-2 h-10 w-full ${s.ecg}`} fill="none">
              <path pathLength="100" d={`M0,26 ${ECG_BEAT} ${ECG_BEAT}`} stroke="#3fe0ff" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
