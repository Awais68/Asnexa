"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { insuranceHero } from "@/content/pages/insurance";
import { ShieldGlobe } from "./ShieldGlobe";
import { s } from "./shapes";

/**
 * Insurance hero. The server HTML is fully visible; GSAP only plays an
 * entrance for visitors with motion on, then hands over to slow drifts.
 * Photos arrive as server-rendered nodes so the photo manifest stays off the
 * client bundle.
 */
export function InsuranceHero({ background, inset }: { background: ReactNode; inset: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-ih='eyebrow']", { y: 16, opacity: 0, duration: 0.6 })
          .from("[data-ih='word']", { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.045 }, "-=0.25")
          .from("[data-ih='shield']", { clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%)", duration: 1.1, ease: "expo.out" }, "-=0.5")
          .from("[data-ih='lead']", { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.9")
          .from("[data-ih='cta']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
          .from("[data-ih='chip']", { x: 56, opacity: 0, duration: 0.7, stagger: 0.16 }, "-=0.5")
          .from("[data-ih='check']", { scale: 0, duration: 0.4, stagger: 0.16, ease: "back.out(3)" }, "-=0.6");

        gsap.utils.toArray<HTMLElement>("[data-ih='chip']").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 10 : -10, duration: 3.2 + i * 0.5, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.8 });
        });
        gsap.to("[data-ih='bg']", { scale: 1.08, xPercent: 2, ease: "none", duration: 24, yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = insuranceHero.title.split(" ");
  const accentFrom = words.length - insuranceHero.accentWords;

  return (
    <section
      ref={root}
      aria-labelledby="insurance-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#070b1c] pt-[calc(var(--header-h)+3.5rem)] pb-24 text-text sm:pb-32"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-ih="bg" className="absolute inset-0 origin-center opacity-30 blur-[1px]">
          {background}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#070b1c] via-[#070b1c]/85 to-[#070b1c]/55" />
        <div className="ent-grid absolute inset-0 opacity-40" />
        <div className="absolute -left-40 top-10 size-[36rem] rounded-full bg-[#9aa8ff]/12 blur-[130px]" />
      </div>
      <div className="absolute inset-0 -z-10 hidden md:block">
        <ShieldGlobe />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-center">
        <div>
          <p
            data-ih="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#5ef2c2]"
          >
            <ShieldCheck aria-hidden="true" className="size-3.5" />
            {insuranceHero.eyebrow}
          </p>

          <h1
            id="insurance-hero-title"
            className="mt-6 max-w-3xl font-display text-[2.4rem] font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl"
          >
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span
                    data-ih="word"
                    className={`inline-block ${i >= accentFrom ? "bg-gradient-to-r from-[#9aa8ff] to-[#5ef2c2] bg-clip-text text-transparent" : ""}`}
                  >
                    {w}
                  </span>
                </span>
                {/* The space sits outside the inline-block, where it can't collapse. */}
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          {/* Technique 2: a shield whose shape-outside and clip-path are the same
              polygon, so the lead wraps exactly what you see. xl screens only. */}
          <div className="mt-8 max-w-[42rem]">
            <div data-ih="shield" className={s.shield} aria-hidden="true">
              <div className={s.shieldInner}>
                {inset}
                <span className={s.scan} />
              </div>
            </div>
            <p data-ih="lead" className="text-lg leading-relaxed text-muted">
              {insuranceHero.lead}
            </p>
            <p data-ih="lead" className="mt-4 text-sm text-faint">
              {insuranceHero.note}
            </p>
          </div>

          <div className="clear-both mt-9 flex flex-wrap gap-3">
            <Link
              data-ih="cta"
              href="/contact"
              className="group inline-flex min-h-13 items-center gap-2 rounded-full bg-[#c9b8ff] px-7 font-semibold text-[#0a0616] shadow-[0_18px_40px_-18px_rgb(149_126_240/0.8)] transition-transform hover:-translate-y-0.5"
            >
              Request a free consultation
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              data-ih="cta"
              href="#solutions"
              className="lglass inline-flex min-h-13 items-center rounded-full px-7 font-semibold text-text transition-colors hover:border-[var(--border-strong)]"
            >
              See what we build
            </a>
          </div>
        </div>

        {/* Glass decision chips over the 3D cover: one claim's story. */}
        <ol aria-label="Example: one claim, triaged and explained" className="relative hidden min-h-[22rem] lg:block">
          {insuranceHero.chips.map((c, i) => (
            <li
              key={c}
              data-ih="chip"
              className="lglass absolute flex max-w-[19rem] items-center gap-3 rounded-2xl px-4 py-3 text-sm text-text"
              style={{ top: `${4 + i * 33}%`, left: `${i === 1 ? -6 : 14}%` }}
            >
              <span
                data-ih="check"
                className={`flex size-6 shrink-0 items-center justify-center rounded-full ${i === 2 ? "bg-[#9aa8ff]/20 text-[#9aa8ff]" : "bg-[#5ef2c2]/15 text-[#5ef2c2]"}`}
              >
                <ShieldCheck aria-hidden="true" className="size-3.5" />
              </span>
              <span className="font-mono text-[0.76rem] leading-snug">{c}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
