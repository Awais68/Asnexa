"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ArrowRight, Building2 } from "lucide-react";
import { estateHero } from "@/content/pages/real-estate";
import { SkylineCity } from "./SkylineCity";
import { BLOB_PATH, s } from "./shapes";

/**
 * Real estate hero. The server HTML is fully visible; GSAP only plays an
 * entrance for visitors with motion on, then hands over to slow drifts.
 * Photos arrive as server-rendered nodes so the photo manifest stays off the
 * client bundle.
 */
export function EstateHero({ background, inset }: { background: ReactNode; inset: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-eh='eyebrow']", { y: 16, opacity: 0, duration: 0.6 })
          .from("[data-eh='word']", { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.035 }, "-=0.25")
          .from("[data-eh='survey']", { scaleX: 0, duration: 0.9, ease: "expo.out" }, "-=0.6")
          .from("[data-eh='blob']", { scale: 0.6, opacity: 0, rotate: 6, duration: 1, ease: "back.out(1.6)" }, "-=0.6")
          .from("[data-eh='lead']", { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.8")
          .from("[data-eh='stage']", { y: 10, opacity: 0, duration: 0.45, stagger: 0.08 }, "-=0.5")
          .from("[data-eh='cta']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.3")
          .from("[data-eh='chip']", { x: 48, opacity: 0, duration: 0.7, stagger: 0.14 }, "-=0.6");

        gsap.utils.toArray<HTMLElement>("[data-eh='chip']").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 9 : -9, duration: 3 + i * 0.6, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.6 });
        });
        // The four stages light in turn, on a loop: list, value, transact, manage.
        const stages = gsap.utils.toArray<HTMLElement>("[data-eh='stage-dot']");
        const loop = gsap.timeline({ repeat: -1, delay: 2 });
        stages.forEach((dot) => {
          loop.to(dot, { scale: 1.8, backgroundColor: "#ff9e7a", duration: 0.35, ease: "back.out(3)" }).to(dot, { scale: 1, duration: 0.5 }, "+=0.5");
        });
        gsap.to("[data-eh='bg']", { scale: 1.08, yPercent: -2, ease: "none", duration: 24, yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = estateHero.title.split(" ");
  const accentFrom = words.length - estateHero.accentWords;

  return (
    <section
      ref={root}
      aria-labelledby="estate-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#070b14] pt-[calc(var(--header-h)+3.5rem)] pb-20 text-text sm:pb-28"
    >
      {/* The inline clipPath the blob uses; its path matches the external SVG
          that shape-outside reads. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="re-blob-clip" clipPathUnits="objectBoundingBox">
            <path d={BLOB_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-eh="bg" className="absolute inset-0 origin-center opacity-30 blur-[2px]">
          {background}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#070b14] via-[#070b14]/85 to-[#070b14]/55" />
        <div className="ent-grid absolute inset-0 opacity-40" />
      </div>
      <div className="absolute inset-0 -z-10 hidden md:block">
        <SkylineCity />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
        <div>
          <p
            data-eh="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#ff9e7a]"
          >
            <Building2 aria-hidden="true" className="size-3.5" />
            {estateHero.eyebrow}
          </p>

          <h1
            id="estate-hero-title"
            className="mt-6 max-w-3xl font-display text-[2.3rem] font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl"
          >
            {words.map((w, i) => (
              // The space sits between the masks: inside an inline-block it collapses.
              <span key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span data-eh="word" className={`inline-block ${i >= accentFrom ? "text-[#ff9e7a]" : ""}`}>
                    {w}
                  </span>
                </span>
                {i < words.length - 1 && " "}
              </span>
            ))}
          </h1>

          <div aria-hidden="true" data-eh="survey" className={`mt-6 h-[2px] w-40 origin-left ${s.survey}`} />

          {/* Technique 5: an organic blob. shape-outside reads the external SVG,
              clip-path uses the inline clipPath above, same path, so the lead
              wraps exactly what you see. xl screens only. */}
          <div className="mt-7 max-w-[41rem]">
            <div data-eh="blob" className={s.blob} aria-hidden="true">
              <div className={s.blobInner}>{inset}</div>
            </div>
            <p data-eh="lead" className="text-lg leading-relaxed text-muted">
              {estateHero.lead}
            </p>
            <p data-eh="lead" className="mt-4 text-sm text-faint">
              {estateHero.note}
            </p>
          </div>

          <ul aria-label="What we build for" className="clear-both mt-7 flex flex-wrap gap-x-6 gap-y-2">
            {estateHero.stages.map((st) => (
              <li key={st} data-eh="stage" className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-muted">
                <span data-eh="stage-dot" aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {st}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              data-eh="cta"
              href="/contact"
              className="group inline-flex min-h-13 items-center gap-2 rounded-full bg-[#c9b8ff] px-7 font-semibold text-[#0a0616] shadow-[0_18px_40px_-18px_rgb(149_126_240/0.75)] transition-transform hover:-translate-y-0.5"
            >
              Book a free consultation
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              data-eh="cta"
              href="#build-areas"
              className="lglass inline-flex min-h-13 items-center rounded-full px-7 font-semibold text-text transition-colors hover:border-[var(--border-strong)]"
            >
              See what we build
            </a>
          </div>
        </div>

        {/* Glass status chips over the 3D skyline: one property's day. */}
        <ol aria-label="Example: one property, handled" className="relative hidden min-h-[22rem] lg:block">
          {estateHero.chips.map((c, i) => (
            <li
              key={c}
              data-eh="chip"
              className="lglass absolute flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-text"
              style={{ top: `${6 + i * 32}%`, left: `${i === 1 ? 0 : 18}%` }}
            >
              <span className={`size-2 rounded-full ${i === 1 ? "bg-[#ff9e7a]" : "bg-accent"}`} />
              <span className="font-mono text-[0.78rem]">{c}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
