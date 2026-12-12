"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { retailHero } from "@/content/pages/retail";
import { StoreFloor } from "./StoreFloor";
import { BLOB_PATH, ROSE, s } from "./shapes";

/**
 * Retail hero. The server HTML is fully visible; GSAP only plays an entrance
 * for visitors with motion on, then hands over to slow drifts. Photos arrive
 * as server-rendered nodes so the photo manifest stays off the client bundle.
 */
export function RetailHero({ background, inset }: { background: ReactNode; inset: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-rh='eyebrow']", { y: 16, opacity: 0, duration: 0.6 })
          .from("[data-rh='word']", { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.04 }, "-=0.25")
          .from("[data-rh='bar']", { scaleX: 0, duration: 0.9, ease: "expo.out" }, "-=0.6")
          .from("[data-rh='blob']", { scale: 0.6, opacity: 0, rotate: 8, duration: 1, ease: "back.out(1.6)" }, "-=0.6")
          .from("[data-rh='lead']", { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.8")
          .from("[data-rh='cta']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
          .from("[data-rh='card']", { x: 40, opacity: 0, duration: 0.8 }, "-=0.6")
          .from("[data-rh='signal']", { x: 24, opacity: 0, duration: 0.55, stagger: 0.16 }, "-=0.4")
          .from("[data-rh='meter']", { scaleX: 0, duration: 0.9, stagger: 0.16, ease: "power2.inOut" }, "-=0.7");

        gsap.to("[data-rh='card']", { y: -10, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 2 });
        gsap.utils.toArray<HTMLElement>("[data-rh='tagfloat']").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 12 : -12, rotate: i % 2 ? 4 : -4, duration: 3.2 + i * 0.7, yoyo: true, repeat: -1, ease: "sine.inOut" });
        });
        gsap.to("[data-rh='bg']", { scale: 1.08, xPercent: 2, ease: "none", duration: 24, yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = retailHero.title.split(" ");
  const accentFrom = words.length - retailHero.accentWords;
  const meters = [0.34, 0.72, 1];

  return (
    <section
      ref={root}
      aria-labelledby="retail-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#0b0716] pt-[calc(var(--header-h)+3.5rem)] pb-20 text-text sm:pb-28"
    >
      {/* The inline clipPath the blob uses; its path matches the external SVG
          that shape-outside reads. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="rt-blob-clip" clipPathUnits="objectBoundingBox">
            <path d={BLOB_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-rh="bg" className="absolute inset-0 origin-center opacity-30 blur-[2px]">
          {background}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0716] via-[#0b0716]/85 to-[#0b0716]/60" />
        <div className="ent-grid absolute inset-0 opacity-40" />
        <div className="absolute -right-40 -top-32 size-[36rem] rounded-full bg-[#ff7aa2]/15 blur-[130px]" />
      </div>
      <div className="absolute inset-0 -z-10 hidden md:block">
        <StoreFloor />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
        <div>
          <p
            data-rh="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em]"
            style={{ color: ROSE }}
          >
            <ShoppingBag aria-hidden="true" className="size-3.5" />
            {retailHero.eyebrow}
          </p>

          <h1
            id="retail-hero-title"
            className="mt-6 max-w-3xl font-display text-[2.4rem] font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl"
          >
            {words.map((w, i) => (
              // The space sits outside the inline-block: trailing whitespace
              // inside one collapses, which would glue the words together.
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span data-rh="word" className={`inline-block ${i >= accentFrom ? "bg-gradient-to-r from-[#ff7aa2] to-[#b9a4ff] bg-clip-text text-transparent" : ""}`}>
                    {w}
                  </span>
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <div aria-hidden="true" data-rh="bar" className="mt-6 h-[3px] w-40 origin-left rounded-full bg-gradient-to-r from-[#ff7aa2] via-[#b9a4ff] to-transparent" />

          {/* Technique 5: an organic blob. shape-outside reads the external SVG,
              clip-path uses the inline clipPath above, same path, so the lead
              wraps exactly what you see. xl screens only. */}
          <div className="mt-7 max-w-[41rem]">
            <div data-rh="blob" className={s.blob} aria-hidden="true">
              <div className={s.blobInner}>
                {inset}
                <span className={s.scan} />
              </div>
            </div>
            <p data-rh="lead" className="text-lg leading-relaxed text-muted">
              {retailHero.lead}
            </p>
            <p data-rh="lead" className="mt-4 text-sm text-faint">
              {retailHero.note}
            </p>
          </div>

          <div className="clear-both mt-9 flex flex-wrap gap-3">
            <Link
              data-rh="cta"
              href="/contact"
              className="group inline-flex min-h-13 items-center gap-2 rounded-full bg-accent px-7 font-semibold text-[#03202a] shadow-[0_18px_40px_-18px_rgb(63_224_255/0.7)] transition-transform hover:-translate-y-0.5"
            >
              Request a proposal
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              data-rh="cta"
              href="#solutions"
              className="lglass inline-flex min-h-13 items-center rounded-full px-7 font-semibold text-text transition-colors hover:border-[var(--border-strong)]"
            >
              See what we build
            </a>
          </div>
        </div>

        {/* A liquid-glass "live store signal" card over the 3D floor: one SKU's story. */}
        <div className="relative hidden lg:block">
          <span
            aria-hidden="true"
            data-rh="tagfloat"
            className="lglass absolute -left-10 -top-10 rounded-xl px-3 py-2 font-mono text-xs text-text"
          >
            <span className="mr-1.5 inline-block size-1.5 rounded-full" style={{ background: ROSE }} />
            −18% markdown held
          </span>
          <span aria-hidden="true" data-rh="tagfloat" className="lglass absolute -bottom-8 -right-4 rounded-xl px-3 py-2 font-mono text-xs text-text">
            <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent" />
            BOPIS ready · 12 min
          </span>
          <div data-rh="card" data-glass className="lglass glass-distort rounded-[1.75rem] p-6">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-faint">Live store signal</p>
            <ol aria-label="Example: one fast-selling SKU, handled" className="mt-5 space-y-5">
              {retailHero.chips.map((c, i) => (
                <li key={c} data-rh="signal">
                  <div className="flex items-center gap-3 text-sm text-text">
                    <span className="size-2 shrink-0 rounded-full" style={{ background: i === 0 ? ROSE : i === 1 ? "#b9a4ff" : "var(--accent)" }} />
                    <span className="font-mono text-[0.8rem]">{c}</span>
                  </div>
                  <div aria-hidden="true" className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      data-rh="meter"
                      className="h-full origin-left rounded-full"
                      style={{ width: `${meters[i] * 100}%`, background: i === 0 ? ROSE : i === 1 ? "#b9a4ff" : "var(--accent)" }}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
