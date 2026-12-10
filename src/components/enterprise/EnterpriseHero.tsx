"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { enterpriseHero as h, heroActivity } from "@/content/enterprise-ai";
import { Button } from "@/components/kit";
import { SceneGate } from "@/components/three/SceneGate";
import { usePrefs } from "@/lib/prefs";

const GovernedCoreScene = dynamic(() => import("./GovernedCoreScene"), { ssr: false });

const PHOTO = "/services/heroes/enterprise-ai-city-grid.webp";
/** Where the lit headquarters sits in the photograph; the reticle and core are centred on it. */
const FOCUS = "object-[67%_50%]";

/**
 * Enterprise hero: an aerial night grid of a city with one headquarters lit
 * up, the "one governed system inside a whole organisation" image.
 *
 * Layers, back to front:
 *  1. The photograph, dimmed by a navy scrim built from `--bg` (heavy on the
 *     copy side, light over the headquarters, faded into the page below).
 *  2. Desktop only: a "lens", a second, unscrimmed copy of the photograph
 *     clipped to a hexagon over the headquarters (enterprise.css), opened by
 *     a GSAP iris on --iris, with an SVG reticle and a clipped scan band.
 *     Clip-paths are decorative only; no text sits on a clipped edge.
 *  3. The Three.js governed core, floating over the headquarters.
 *  4. Copy on the left, glass activity cards around the lens.
 *
 * Server HTML is complete and visible; motion only plays when both the site
 * toggle and the OS allow it.
 */
export function EnterpriseHero() {
  const root = useRef<HTMLElement>(null);
  const { ready, motion } = usePrefs();

  useEffect(() => {
    if (!ready || !motion) return;
    const mm = gsap.matchMedia();
    mm.add(
      { ok: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 1024px)" },
      (c) => {
        const { ok, wide } = c.conditions as { ok: boolean; wide: boolean };
        if (!ok) return;
        const ctx = gsap.context(() => {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.from("[data-eh='meta']", { y: 14, autoAlpha: 0, duration: 0.5, stagger: 0.06 })
            .from("[data-eh='word']", { yPercent: 110, duration: 0.8, stagger: 0.045 }, "-=0.2")
            .from("[data-eh='lead']", { y: 18, autoAlpha: 0, duration: 0.6 }, "-=0.5")
            .from("[data-eh='cta']", { y: 14, autoAlpha: 0, duration: 0.5 }, "-=0.4")
            .from("[data-eh='stat']", { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.07 }, "-=0.3");

          if (wide) {
            tl.fromTo("[data-eh='lens']", { "--iris": 0 }, { "--iris": 1, duration: 1.4, ease: "expo.inOut" }, 0.2)
              .from("[data-eh='reticle']", { scale: 0.86, autoAlpha: 0, duration: 1.1, ease: "power2.out" }, 0.9)
              .from("[data-eh='chip']", { y: 22, autoAlpha: 0, duration: 0.7, stagger: 0.12 }, 1.1);

            // A thin band of light sweeps down the lens, like a scanner reading the building.
            gsap.fromTo(
              "[data-eh='scan']",
              { clipPath: "polygon(0% -14%, 100% -6%, 100% 0%, 0% -8%)" },
              {
                clipPath: "polygon(0% 100%, 100% 108%, 100% 114%, 0% 106%)",
                duration: 4.2,
                ease: "sine.inOut",
                repeat: -1,
                repeatDelay: 1.6,
                delay: 1.8,
              }
            );
            // The reticle ticks turn slowly, the lens itself stays put.
            gsap.to("[data-eh='ticks']", { rotate: 360, duration: 90, ease: "none", repeat: -1 });
            // Glass cards drift a few pixels, out of phase, so the scene breathes.
            gsap.utils.toArray<HTMLElement>("[data-eh='chip']").forEach((el, i) => {
              gsap.to(el, { y: i % 2 ? 6 : -6, duration: 3.6 + i * 0.7, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.8 });
            });
          }

          // Slow push-in on the city so the still reads as a live view.
          gsap.to("[data-eh='photo']", { scale: 1.07, duration: 26, ease: "none", yoyo: true, repeat: -1 });
        }, root);
        return () => ctx.revert();
      }
    );
    return () => mm.revert();
  }, [ready, motion]);

  const lead = h.titleLead.split(" ");
  const accent = h.titleAccent.split(" ");

  return (
    <section
      ref={root}
      aria-labelledby="ent-hero-title"
      className="ent-hero theme-dark relative isolate overflow-hidden bg-bg text-text"
    >
      {/* 1. Photograph + navy scrim. */}
      <div aria-hidden="true" className="absolute inset-0 -z-30 overflow-hidden">
        <div data-eh="photo" className="ent-photo absolute inset-0 will-change-transform">
          <Image src={PHOTO} alt="" fill preload sizes="100vw" className={`object-cover ${FOCUS}`} />
        </div>
      </div>
      <div aria-hidden="true" className="ent-scrim absolute inset-0 -z-20" />

      {/* 2. Lens over the headquarters (desktop): an unscrimmed copy of the
          photograph, clipped to a hexagon whose size is the --iris variable. */}
      <div aria-hidden="true" data-eh="lens" className="ent-lens pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        <div data-eh="photo" className="ent-photo absolute inset-0 will-change-transform">
          <Image src={PHOTO} alt="" fill sizes="100vw" className={`object-cover ${FOCUS}`} />
        </div>
        <div className="absolute inset-0 bg-bg/25" />
        <div data-eh="scan" className="ent-scan absolute inset-0" />
      </div>
      <svg
        aria-hidden="true"
        data-eh="reticle"
        viewBox="0 0 100 115.47"
        className="ent-reticle pointer-events-none absolute -z-10 hidden overflow-visible text-accent lg:block"
      >
        <polygon
          points="50,0 100,28.87 100,86.6 50,115.47 0,86.6 0,28.87"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.8"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <polygon
          points="50,-7 106,25.2 106,90.3 50,122.5 -6,90.3 -6,25.2"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeDasharray="2 5"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <g data-eh="ticks" style={{ transformOrigin: "50px 57.735px" }}>
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              x1="50"
              y1="-13"
              x2="50"
              y2={i % 3 === 0 ? "-19" : "-16"}
              stroke="currentColor"
              strokeOpacity={i % 3 === 0 ? 0.9 : 0.4}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              transform={`rotate(${i * 30} 50 57.735)`}
            />
          ))}
        </g>
      </svg>

      {/* 3. Three.js governed core over the headquarters. */}
      <SceneGate
        className="ent-scene pointer-events-none absolute -z-10"
        render={(running, onReady) => <GovernedCoreScene running={running} onReady={onReady} />}
      />

      {/* 4. Copy. */}
      <div className="shell relative w-full pb-20 pt-[calc(var(--header-h)+3.5rem)] sm:pb-24 lg:pb-16 lg:pt-[calc(var(--header-h)+2rem)]">
        <div className="max-w-xl lg:max-w-[min(40rem,46vw)]">
          <nav aria-label="Breadcrumb" data-eh="meta" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <li>
                <Link href="/" className="hover:text-text">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li>
                <Link href="/services" className="hover:text-text">Services</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
              <li aria-current="page" className="text-text">Enterprise AI</li>
            </ol>
          </nav>

          <p
            data-eh="meta"
            className="lglass-thin inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-eyebrow uppercase text-accent-soft"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {h.eyebrow}
          </p>

          <h1
            id="ent-hero-title"
            aria-label={`${h.titleLead} ${h.titleAccent}`}
            className="mt-6 font-display text-d1 font-medium leading-[1.04] text-balance text-text lg:text-[clamp(3rem,4.6vw,4.5rem)]"
          >
            {[...lead.map((w) => [w, false] as const), ...accent.map((w) => [w, true] as const)].map(([w, isAccent], i, all) => (
              <Fragment key={i}>
                <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                  <span data-eh="word" className={`inline-block will-change-transform ${isAccent ? "text-accent" : ""}`}>
                    {w}
                  </span>
                </span>
                {i < all.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <p data-eh="lead" className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
            {h.lead}
          </p>

          <div data-eh="cta" className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={h.primaryCta.href} size="lg" magnetic>
              {h.primaryCta.label}
            </Button>
            <Button href={h.secondaryCta.href} variant="secondary" size="lg" arrow={false}>
              {h.secondaryCta.label}
            </Button>
          </div>

          <dl className="lglass mt-10 grid max-w-lg grid-cols-3 divide-x divide-[var(--glass-border-flat)] rounded-2xl">
            {[{ value: `${h.badge.value}${h.badge.suffix}`, label: h.badge.label }, ...h.stats].map((s, i) => (
              <div key={s.label} data-eh="stat" className="flex flex-col p-4 sm:p-5">
                <dt className="order-last mt-1 text-xs leading-snug text-muted">{s.label}</dt>
                <dd className={`font-display text-2xl font-semibold sm:text-4xl ${i === 0 ? "text-accent" : "text-text"}`}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Example activity around the lens. Decorative positions, real list semantics. */}
      <ul aria-label="Example governed activity" className="ent-chips pointer-events-none absolute inset-0 hidden lg:block">
        {heroActivity.map((c, i) => (
          <li
            key={c.text}
            data-eh="chip"
            className={`ent-chip ent-chip-${i} lglass pointer-events-auto absolute flex max-w-[17rem] items-start gap-3 rounded-2xl px-4 py-3 text-sm text-text`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full ${i === 1 ? "bg-accent-2/20 text-accent-2-soft" : "bg-accent/15 text-accent"}`}
            >
              <ShieldCheck className="size-4" />
            </span>
            <span>
              <span className="block font-semibold">{c.text}</span>
              <span className="block text-xs leading-snug text-muted">{c.meta}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
