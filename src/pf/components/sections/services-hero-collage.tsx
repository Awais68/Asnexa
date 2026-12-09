"use client";

import Image from "next/image";
import { GsapParallax } from "@/pf/components/motion/gsap-fx";
import { SceneBackdrop } from "@/pf/components/three/scene-backdrop";

/** Three-up artwork strip under the /services hero, each column on its own drift. */
const TILES = [
  {
    image: "/agentic-ai/digital-fte-ai-employee-ad-4x3.jpg",
    alt: "An autonomous AI employee publishing across every connected platform from a single brain",
    label: "Agent systems",
    strength: 55,
    className: "mt-0",
  },
  {
    image: "/agentic-ai/hero-autonomous-agent.jpg",
    alt: "An autonomous agent running a workload unattended on an operations console",
    label: "Digital FTEs",
    strength: 25,
    className: "sm:mt-10",
  },
  {
    image: "/agentic-ai/ai-software-development.jpg",
    alt: "Developer building a production Next.js application",
    label: "Product builds",
    strength: 70,
    className: "sm:mt-4",
  },
];

export function ServicesHeroCollage() {
  return (
    <section className="relative overflow-hidden pb-20">
      <SceneBackdrop className="opacity-50" count={650} radius={5} />
      <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {TILES.map((tile) => (
            <GsapParallax
              key={tile.label}
              strength={tile.strength}
              className={tile.className}
            >
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                <Image
                  src={tile.image}
                  alt={tile.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-[var(--color-bg)]/10 to-transparent" />
                <figcaption className="absolute bottom-4 left-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  {tile.label}
                </figcaption>
              </figure>
            </GsapParallax>
          ))}
        </div>
      </div>
    </section>
  );
}
