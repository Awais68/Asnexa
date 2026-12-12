"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ArrowRight, GraduationCap } from "lucide-react";
import { eduHero } from "@/content/pages/education";
import { EduConstellation } from "./EduConstellation";
import { s } from "./shapes";

/**
 * Education hero. The server HTML is fully visible; GSAP only plays an
 * entrance for visitors with motion on (words rise, the chalk underline draws
 * itself, the circle photo irises open, chips slide in), then hands over to
 * slow drifts. Photos arrive as server-rendered nodes so the photo manifest
 * stays off the client bundle.
 */
export function EduHero({ background, inset }: { background: ReactNode; inset: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const chalk = root.current?.querySelector<SVGPathElement>("[data-eh='chalk'] path");
        const len = chalk?.getTotalLength() ?? 0;
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-eh='eyebrow']", { y: 16, opacity: 0, duration: 0.6 })
          .from("[data-eh='word']", { yPercent: 115, rotate: 4, opacity: 0, duration: 0.85, stagger: 0.045 }, "-=0.25");
        if (chalk) {
          tl.fromTo(chalk, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, "-=0.45");
        }
        tl.fromTo(
          "[data-eh='circle']",
          { clipPath: "circle(0% at 50% 50%)" },
          { clipPath: "circle(50% at 50% 50%)", duration: 1.1, ease: "expo.out" },
          "-=0.9",
        )
          .from("[data-eh='lead']", { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.9")
          .from("[data-eh='cta']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
          .from("[data-eh='chip']", { x: 56, opacity: 0, duration: 0.75, stagger: 0.15, ease: "back.out(1.4)" }, "-=0.6");

        gsap.utils.toArray<HTMLElement>("[data-eh='chip']").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 10 : -10, duration: 3.2 + i * 0.5, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.8 });
        });
        gsap.to("[data-eh='bg']", { scale: 1.08, xPercent: 2, ease: "none", duration: 24, yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = eduHero.title.split(" ");
  const accentFrom = words.length - eduHero.accentWords;

  return (
    <section
      ref={root}
      aria-labelledby="edu-hero-title"
      className={`theme-dark relative isolate overflow-hidden bg-[#070818] pt-[calc(var(--header-h)+3.5rem)] pb-28 text-text sm:pb-36 ${s.seamV}`}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-eh="bg" className="absolute inset-0 origin-center opacity-30">
          {background}
        </div>
        <div className="absolute inset-0 bg-[#070818]/80" />
        <div className="ent-grid absolute inset-0 opacity-40" />
      </div>
      <div className="absolute inset-0 -z-10 hidden md:block">
        <EduConstellation />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
        <div>
          <p
            data-eh="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#7cf5c8]"
          >
            <GraduationCap aria-hidden="true" className="size-3.5" />
            {eduHero.eyebrow}
          </p>

          <h1
            id="edu-hero-title"
            className="mt-6 max-w-3xl font-display text-[2.4rem] font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl"
          >
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span data-eh="word" className={`inline-block ${i >= accentFrom ? "text-[#c4a7ff]" : ""}`}>
                    {w}
                  </span>
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <svg data-eh="chalk" aria-hidden="true" viewBox="0 0 220 14" className={`mt-3 h-3.5 w-56 ${s.chalk}`}>
            <path d="M3 9 C 40 3, 70 12, 110 7 S 180 3, 217 8" />
          </svg>

          {/* Technique 1: a circular photo floated with shape-outside: circle(50%)
              and shape-margin: 10px, so the lead wraps its curve. xl screens only. */}
          <div className="mt-7 max-w-[41rem]">
            <div data-eh="circle" className={s.circle} aria-hidden="true">
              {inset}
              <span className="absolute inset-0 rounded-full ring-2 ring-inset ring-[#c4a7ff]/70" />
            </div>
            <p data-eh="lead" className="text-lg leading-relaxed text-muted">
              {eduHero.lead}
            </p>
            <p data-eh="lead" className="mt-4 text-sm text-faint">
              {eduHero.note}
            </p>
          </div>

          <div className="clear-both mt-9 flex flex-wrap gap-3">
            <Link
              data-eh="cta"
              href="/contact"
              className="group inline-flex min-h-13 items-center gap-2 rounded-full bg-[#c9b8ff] px-7 font-semibold text-[#0a0616] shadow-[0_18px_40px_-18px_rgb(149_126_240/0.8)] transition-transform hover:-translate-y-0.5"
            >
              Request a free consultation
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              data-eh="cta"
              href="#edu-services"
              className="lglass inline-flex min-h-13 items-center rounded-full px-7 font-semibold text-text transition-colors hover:border-[var(--border-strong)]"
            >
              See what we build
            </a>
          </div>
        </div>

        {/* Glass status chips over the constellation: one class, one morning. */}
        <ol aria-label="Example: what a teacher sees at the start of the day" className="relative hidden min-h-[22rem] lg:block">
          {eduHero.chips.map((c, i) => (
            <li
              key={c}
              data-eh="chip"
              className="lglass absolute flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-text"
              style={{ top: `${6 + i * 32}%`, left: `${i === 1 ? 0 : 18}%` }}
            >
              <span className={`size-2 rounded-full ${i === 1 ? "bg-[#c4a7ff]" : "bg-[#7cf5c8]"}`} />
              <span className="font-mono text-[0.78rem]">{c}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
