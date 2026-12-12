"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { ServicePageContent } from "@/pf/data/service-pages";
import { CtaButton } from "@/components/ui/CtaButton";
import { SceneGate } from "@/components/three/SceneGate";

const PlannerGraphScene = dynamic(() => import("./PlannerGraphScene"), { ssr: false });

const STAGE_LABELS = ["Planner", "Tool agents", "Your approval", "Done"];

/**
 * Custom agents hero. Centred copy framed by two slanted floats (technique:
 * left + right shape-outside polygons), then a stage where the planner graph
 * runs. GSAP plays the entrance only for visitors with motion on; the server
 * HTML is complete and visible without it.
 */
export function AgentsHero({ hero }: { hero: ServicePageContent["hero"] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-ah='badge']", { y: 14, opacity: 0, duration: 0.5 })
          .from("[data-ah='word']", { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.04 }, "-=0.2")
          .from("[data-ah='float-l']", { xPercent: -40, opacity: 0, duration: 1, ease: "expo.out" }, "-=0.6")
          .from("[data-ah='float-r']", { xPercent: 40, opacity: 0, duration: 1, ease: "expo.out" }, "<")
          .from("[data-ah='lead']", { opacity: 0, duration: 0.8 }, "-=0.7")
          .from("[data-ah='cta']", { y: 12, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.5")
          .from("[data-ah='stage']", { y: 30, opacity: 0, duration: 0.9 }, "-=0.4")
          .from("[data-ah='label']", { y: 10, opacity: 0, duration: 0.45, stagger: 0.1 }, "-=0.5");
        gsap.to("[data-ah='bg']", { scale: 1.08, duration: 22, ease: "none", yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const hi = hero.title.indexOf(hero.highlight);
  const lead = hi >= 0 ? hero.title.slice(0, hi).trim() : hero.title;
  const words = [...lead.split(" "), ...(hi >= 0 ? hero.highlight.split(" ") : [])];
  const accentFrom = lead.split(" ").length;

  return (
    <section
      ref={root}
      aria-labelledby="agt-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#070b1a] pt-[calc(var(--header-h)+3.5rem)] text-text"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <div data-ah="bg" className="absolute inset-0">
          <Image
            src="/images/redesign/agents/wired-workflow.webp"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
        </div>
        <div className="absolute inset-0 bg-[#070b1a]/70" />
        <div className="ent-grid absolute inset-0" />
      </div>

      <div className="mx-auto max-w-5xl px-5 text-center sm:px-10">
        <p
          data-ah="badge"
          className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent"
        >
          <span className="size-1.5 rounded-full bg-accent" />
          {hero.badge}
        </p>

        <h1
          id="agt-hero-title"
          className="mx-auto mt-6 max-w-4xl font-display text-[2.5rem] font-medium leading-[1.03] tracking-[-0.03em] text-balance sm:text-6xl lg:text-[4.4rem]"
        >
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className="inline-block overflow-hidden pb-1 align-bottom">
                <span data-ah="word" className={`inline-block ${i >= accentFrom ? "italic text-accent" : ""}`}>
                  {w}
                </span>
              </span>
              {i < words.length - 1 && " "}
            </Fragment>
          ))}
        </h1>

        {/* Technique: two floated divs with matching shape-outside / clip-path
            polygons. The lead between them narrows like a funnel. */}
        <div className="mt-10">
          <div data-ah="float-l" aria-hidden="true" className="agt-funnel agt-funnel--l">
            <Image src="/images/redesign/agents/strand.webp" alt="" fill sizes="280px" className="object-cover object-left" />
            <div className="absolute inset-0 bg-[#3fe0ff]/10" />
          </div>
          <div data-ah="float-r" aria-hidden="true" className="agt-funnel agt-funnel--r">
            <Image src="/images/redesign/agents/strand.webp" alt="" fill sizes="280px" className="-scale-x-100 object-cover object-left" />
            <div className="absolute inset-0 bg-[#7354f5]/15" />
          </div>
          <p data-ah="lead" className="text-lg leading-relaxed text-muted sm:text-xl">
            {hero.description}
          </p>
        </div>

        <div className="clear-both flex flex-col items-center justify-center gap-3 pt-10 sm:flex-row">
          <span data-ah="cta">
            <CtaButton href="/contact" tone="light">
              Book a free workflow review
            </CtaButton>
          </span>
          <a
            data-ah="cta"
            href="#offerings"
            className="lglass inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 font-semibold text-text"
          >
            See what we automate <ArrowDown aria-hidden="true" className="size-4" />
          </a>
        </div>

        <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-3">
          {hero.stats.map((s) => (
            <div key={s.label} data-ah="cta" className="lglass flex flex-col rounded-2xl px-3 py-4">
              <dt className="text-xs leading-snug text-muted sm:text-sm">{s.label}</dt>
              <dd className="order-first font-display text-3xl font-semibold text-text sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* The stage: the planner graph runs here, under the copy, never behind it. */}
      <div data-ah="stage" className="agt-stage relative mt-14 h-[16rem] sm:h-[20rem] lg:h-[23rem]">
        <SceneGate
          render={(running, onReady) => <PlannerGraphScene running={running} onReady={onReady} />}
          fallback={<GraphStill />}
        />
        <ol
          aria-label="How a run moves through the system"
          className="lglass absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 font-mono text-[0.68rem] text-muted sm:gap-2.5 sm:text-xs"
        >
          {STAGE_LABELS.map((l, i) => (
            <li key={l} data-ah="label" className="flex items-center gap-1.5 sm:gap-2.5">
              {i > 0 && (
                <ArrowRight aria-hidden="true" className="size-3 text-accent" />
              )}
              <span className={i === 2 ? "text-[#b9a4ff]" : ""}>{l}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The planner graph drawn flat, for visitors without the 3D scene. */
function GraphStill() {
  const tools = [18, 40, 60, 82];
  return (
    <svg viewBox="0 0 1000 100" preserveAspectRatio="xMidYMid meet" className="absolute inset-x-0 top-6 mx-auto h-[70%] w-full max-w-4xl">
      {tools.map((y) => (
        <g key={y} fill="none" stroke="#3fe0ff" strokeOpacity="0.45" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
          <path d={`M 110 50 Q 260 ${y} 400 ${y}`} />
          <path d={`M 400 ${y} Q 560 ${y} 690 50`} />
        </g>
      ))}
      <path d="M 690 50 L 890 50" stroke="#b9a4ff" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <rect x="98" y="38" width="24" height="24" transform="rotate(45 110 50)" fill="#7354f5" />
      {tools.map((y) => (
        <rect key={y} x="390" y={y - 8} width="20" height="16" rx="3" fill="#121c3c" stroke="#3fe0ff" strokeOpacity="0.7" />
      ))}
      <circle cx="690" cy="50" r="13" fill="#0a1226" stroke="#b9a4ff" strokeWidth="2" />
      <circle cx="890" cy="50" r="10" fill="none" stroke="#3fe0ff" strokeWidth="5" />
    </svg>
  );
}
