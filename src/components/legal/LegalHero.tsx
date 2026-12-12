"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ArrowRight, Scale } from "lucide-react";
import { legalHero } from "@/content/pages/legal";
import { CaseFile } from "./CaseFile";
import { SEAL_PATH, s } from "./shapes";

/**
 * Legal hero. The server HTML is fully visible; GSAP only plays an entrance
 * for visitors with motion on, then hands over to slow drifts. Photos arrive
 * as server-rendered nodes so the photo manifest stays off the client bundle.
 */
export function LegalHero({ background, inset }: { background: ReactNode; inset: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-lh='eyebrow']", { y: 16, opacity: 0, duration: 0.6 })
          .from("[data-lh='word']", { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.035 }, "-=0.25")
          .from("[data-lh='rule']", { scaleX: 0, duration: 0.9, ease: "expo.out" }, "-=0.6")
          .from("[data-lh='seal']", { scale: 0.5, opacity: 0, rotate: 14, duration: 1.1, ease: "back.out(1.5)" }, "-=0.6")
          .from("[data-lh='lead']", { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.85")
          .from("[data-lh='cta']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
          // Chips arrive like pages being dealt onto a desk.
          .from("[data-lh='chip']", { y: 40, opacity: 0, duration: 0.8, stagger: 0.16 }, "-=0.6");

        gsap.utils.toArray<HTMLElement>("[data-lh='chip']").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 8 : -8, duration: 3.4 + i * 0.5, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.8 });
        });
        gsap.to("[data-lh='bg']", { scale: 1.07, yPercent: -2, ease: "none", duration: 24, yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = legalHero.title.split(" ");
  const accentFrom = words.length - legalHero.accentWords;

  return (
    <section
      ref={root}
      aria-labelledby="legal-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#070b18] pt-[calc(var(--header-h)+3.5rem)] pb-20 text-text sm:pb-28"
    >
      {/* The inline clipPath the seal uses; its path matches the external SVG
          that shape-outside reads. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="lg-seal-clip" clipPathUnits="objectBoundingBox">
            <path d={SEAL_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-lh="bg" className="absolute inset-0 origin-center opacity-25 blur-[2px]">
          {background}
        </div>
        <div className="absolute inset-0 bg-[#070b18]/75" />
        <div className="ent-grid absolute inset-0 opacity-40" />
      </div>
      <div className="absolute inset-0 -z-10 hidden md:block">
        <CaseFile />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
        <div>
          <p
            data-lh="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#d9b26a]"
          >
            <Scale aria-hidden="true" className="size-3.5" />
            {legalHero.eyebrow}
          </p>

          <h1
            id="legal-hero-title"
            className="mt-6 max-w-3xl font-display text-[2.3rem] font-medium leading-[1.06] tracking-[-0.025em] text-balance sm:text-[3.6rem]"
          >
            {/* The space sits outside each clipping box: inside an inline-block it
                is trailing white space and collapses, gluing the words together. */}
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span data-lh="word" className={`inline-block ${i >= accentFrom ? "text-accent" : ""}`}>
                    {w}
                  </span>
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <div aria-hidden="true" data-lh="rule" className={`mt-6 w-40 origin-left ${s.rule}`} />

          {/* Technique 5: a wax-seal blob. shape-outside reads the external SVG,
              clip-path uses the inline clipPath above, same path, so the lead
              wraps exactly what you see. xl screens only. */}
          <div className="mt-7 max-w-[41rem]">
            <div data-lh="seal" className={s.seal} aria-hidden="true">
              <div className={s.sealInner}>{inset}</div>
            </div>
            <p data-lh="lead" className="text-lg leading-relaxed text-muted">
              {legalHero.lead}
            </p>
            <p data-lh="lead" className="mt-4 text-sm text-faint">
              {legalHero.note}
            </p>
          </div>

          <div className="clear-both mt-9 flex flex-wrap gap-3">
            <Link
              data-lh="cta"
              href="/contact"
              className="group inline-flex min-h-13 items-center gap-2 rounded-full bg-[#c9b8ff] px-7 font-semibold text-[#0a0616] shadow-[0_18px_40px_-18px_rgb(149_126_240/0.7)] transition-transform hover:-translate-y-0.5"
            >
              Request a free consultation
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              data-lh="cta"
              href="#solutions"
              className="lglass inline-flex min-h-13 items-center rounded-full px-7 font-semibold text-text transition-colors hover:border-[var(--border-strong)]"
            >
              See what we build
            </a>
          </div>
        </div>

        {/* Glass "pages" over the 3D scale: one contract's story. */}
        <ol aria-label="Example: one contract, reviewed" className="relative hidden min-h-[22rem] lg:block">
          {legalHero.chips.map((c, i) => (
            <li
              key={c}
              data-lh="chip"
              className={`lglass absolute flex items-center gap-3 rounded-xl bg-[#070b18]/70 px-4 py-3 text-sm text-text ${s.folio}`}
              style={{ top: `${6 + i * 32}%`, left: `${i === 1 ? 0 : 18}%` }}
            >
              <span className={`size-2 rounded-full ${i === 1 ? "bg-[#d9b26a]" : "bg-accent"}`} />
              <span className="font-mono text-[0.78rem]">{c}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
