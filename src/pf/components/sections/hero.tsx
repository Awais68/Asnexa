"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowDown, ArrowRight, Bot, Mail } from "lucide-react";
import { Github, Linkedin } from "@/pf/lib/brand-icons";
import { profile } from "@/pf/data/site";
import { Button } from "@/pf/components/ui/button";
import { DynamicIcon } from "@/pf/lib/icons";
import { useTypewriter } from "@/pf/hooks/use-typewriter";
import Image from "next/image";
import { SceneBackdrop } from "@/pf/components/three/scene-backdrop";
import { openAssistant } from "@/pf/lib/assistant-state";

// A small, curated icon row of the core stack shown under the hero copy.
const HERO_TECH = [
  { name: "AI Agents", icon: "bot" },
  { name: "Digital FTE", icon: "agent" },
  { name: "Next.js", icon: "layout" },
  { name: "TypeScript", icon: "file-code" },
  { name: "React", icon: "atom" },
  { name: "Node.js", icon: "hexagon" },
  { name: "Python", icon: "file-code" },
];

export function Hero() {
  const typed = useTypewriter(profile.typewriterRoles);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16 lg:pt-24"
    >
      <div className="bg-dot-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
      <SceneBackdrop className="opacity-60" count={800} radius={5.2} />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:px-8 lg:px-12 xl:gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left column: copy */}
        <div>
          {/* 1. Availability badge */}
          <div
            style={{ "--hero-y": "16px", "--hero-t": "0.6s" } as CSSProperties}
            className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5"
          >
            <span className="status-dot h-2 w-2 rounded-full bg-[var(--color-online)]" />
            <span className="font-mono text-xs text-[var(--color-text-muted)]">
              {profile.availability}
            </span>
          </div>

          {/* 2. Headline. Static and never animated: it is the LCP element, so
              it must paint with the server HTML and keep its size. */}
          <h1 className="mb-3 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl lg:leading-[1.1]">
            Hi, I&apos;m {profile.name}
            <br />
            <span className="text-[var(--color-text-muted)]">{profile.headline}</span>
          </h1>

          {/* Typewriter line. min-h reserves two lines so a long role wrapping
              never shifts the copy below it. */}
          <p
            style={{ "--hero-d": "0.15s" } as CSSProperties}
            className="hero-in-fade mb-6 min-h-[2lh] font-display text-xl font-semibold leading-snug sm:text-2xl"
          >
            <span className="text-[var(--color-text-muted)]">a </span>
            <span className="text-[var(--color-accent)]">{typed}</span>
            <m.span
              aria-hidden
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="ml-0.5 inline-block w-[3px] translate-y-1 self-stretch bg-[var(--color-accent)]"
              style={{ height: "0.9em" }}
            />
            <span className="text-[var(--color-text-muted)]"> Specialist</span>
          </p>

          {/* 3. Paragraph */}
          <p
            style={{ "--hero-d": "0.2s" } as CSSProperties}
            className="hero-in mb-8 max-w-xl text-justify text-base leading-relaxed text-[var(--color-text-muted)] lg:text-lg"
          >
            {profile.tagline}
          </p>

          {/* 4. Button row */}
          <div
            style={{ "--hero-d": "0.3s" } as CSSProperties}
            className="hero-in mb-5 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center sm:flex-wrap"
          >
            <Link href="/contact" className="w-full sm:w-auto">
              <Button className="w-full rounded-md sm:w-auto">
                Get Your Project Done <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#process" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full rounded-md sm:w-auto">
                How a Digital FTE works
              </Button>
            </Link>
          </div>

          {/* 5. Chat prompt */}
          <button
            type="button"
            onClick={openAssistant}
            aria-haspopup="dialog"
            aria-controls="assistant-widget-panel"
            style={{ "--hero-d": "0.4s" } as CSSProperties}
            className="hero-in-fade mb-7 flex min-h-11 items-center gap-2 font-mono text-xs text-[var(--color-text-faint)] transition-colors hover:text-[var(--color-text)] focus-visible:text-[var(--color-text)]"
          >
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            Ask about a project →
          </button>

          {/* 6. Two-column meta row */}
          <div
            style={{ "--hero-d": "0.5s" } as CSSProperties}
            className="hero-in flex flex-col gap-6"
          >
            {/* TECH STACK */}
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                TECH STACK
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {HERO_TECH.map(({ name, icon }) => (
                  <span
                    key={name}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--color-border)]"
                  >
                    <DynamicIcon
                      name={icon}
                      className="h-[18px] w-[18px] text-[var(--color-accent)]"
                    />
                  </span>
                ))}
              </div>
            </div>

            {/* CONNECT */}
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                CONNECT
              </p>
              <div className="flex items-center gap-3">
                {[
                  { href: profile.social.linkedin, icon: Linkedin, label: "LinkedIn", external: true },
                  { href: profile.social.github, icon: Github, label: "GitHub", external: true },
                  { href: `mailto:${profile.email}`, icon: Mail, label: "Email", external: false },
                ].map(({ href, icon: Icon, label, external }) => (
                  <a
                    key={href}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer me" : undefined}
                    aria-label={`AsNexa on ${label}${external ? "" : " (compose an email)"}`}
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: portrait image */}
        <div
          style={{ "--hero-d": "0.2s", "--hero-t": "0.8s" } as CSSProperties}
          className="hero-in-pop relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            <Image
              src="/shaikh.png"
              alt="Portrait of Awais Niaz, Full-Stack and Agentic AI Engineer"
              fill
              priority
              sizes="(max-width: 640px) 300px, (max-width: 1024px) 360px, 420px"
              className=" !h-fit object-cover object-center"
              // className="!top-10 !h-[calc(100%-2.5rem)] object-cover object-center"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2 font-mono text-xs">
            <span className="status-dot mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-online)]" />
            agent-status ONLINE
          </div>
        </div>
      </div>

      {/* Right-edge scroll progress dots */}
      <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2.5 lg:flex">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`block rounded-full transition-all duration-300 ${
              i === 0
                ? "h-2 w-2 bg-[var(--color-accent)]"
                : "h-1.5 w-1.5 bg-[var(--color-text-faint)]"
            }`}
          />
        ))}
      </div>

      {/* "SCROLL" indicator */}
      <m.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 p-3 text-[var(--color-text-faint)]"
        aria-label="Scroll to content"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest">
          SCROLL
        </span>
        <ArrowDown className="h-4 w-4" />
      </m.a>
    </section>
  );
}
