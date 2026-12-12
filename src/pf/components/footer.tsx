"use client";

import Link from "next/link";
import Image from "next/image";
import { type CSSProperties } from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { Github, Linkedin, Twitter, Instagram, Facebook, Medium } from "@/pf/lib/brand-icons";
import { profile, navLinks, socialLinks, services } from "@/pf/data/site";
import { products } from "@/pf/data/products";
import { LocalTime } from "@/pf/components/local-time";
import { Magnetic, GsapStagger } from "@/pf/components/motion/gsap-fx";
import { prefersReducedMotion } from "@/pf/lib/reduced-motion";
import { cn } from "@/pf/lib/utils";
import { DottedGlobe } from "@/pf/components/dotted-globe";

const socialIconMap: Record<string, { icon: typeof Github; color: string }> = {
  "in/awaisniaz-dev": { icon: Linkedin, color: "#0A66C2" },
  "@Awais68": { icon: Github, color: "#ffffff" },
  "@AwaisNiaz1709": { icon: Twitter, color: "#1DA1F2" },
  "@awaisshaikh0002": { icon: Instagram, color: "#E4405F" },
  "Awais Shaikh": { icon: Facebook, color: "#1877F2" },
  "@asnexatechnologies": { icon: Medium, color: "#ffffff" },
};

const WORDMARK = "ASNEXA";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-soft)]">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.3] [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <DottedGlobe className="absolute -right-40 bottom-[-10rem] hidden h-[560px] w-[560px] opacity-70 md:block" />

      <CtaRow />
      <ServiceRibbon />

      <div className="relative mx-auto max-w-[1560px] px-6 py-10 sm:px-8 lg:px-12 lg:py-12">
        <GsapStagger
          className="grid grid-cols-1 gap-8 md:grid-cols-5"
          stagger={0.08}
          y={26}
        >
          {/* Identity */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 font-display text-lg font-semibold"
            >
              <Image
                src="/finalLogo.png"
                alt="AsNexa Technologies"
                width={112}
                height={112}
                className="h-11 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              />
              AsNexa Technologies
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--color-text-muted)]">
              AI agents and Next.js SaaS products. Spec first, then shipped.
              Working with teams worldwide.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="group mt-4 inline-flex min-h-11 items-center gap-2 font-mono text-sm text-[var(--color-accent)]"
            >
              <Mail className="h-4 w-4" />
              <span className="relative">
                {profile.email}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[var(--color-accent)] transition-all duration-500 group-hover:w-full" />
              </span>
            </a>

            <div className="mt-3 flex items-center gap-3">
              <span className="status-dot h-2 w-2 rounded-full bg-[var(--color-online)]" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {profile.availability}
              </span>
            </div>
            <LocalTime />

            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map(({ label, handle, href }) => {
                const entry = socialIconMap[handle];
                if (!entry) return null;
                const { icon: Icon, color } = entry;
                return (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`${label} (${handle}), opens in a new tab`}
                    className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]"
                    style={{ "--brand": color } as CSSProperties}
                  >
                    {/* Brand-coloured wash rises from the bottom on hover */}
                    <span
                      className="absolute inset-0 translate-y-full bg-[var(--brand)] opacity-15 transition-transform duration-300 group-hover:translate-y-0"
                      aria-hidden
                    />
                    <Icon className="relative h-4 w-4 transition-colors group-hover:text-[var(--brand)]" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigate */}
          <FooterColumn title="Navigate">
            {navLinks.map((link) => (
              <li key={link.href}>
                <FooterLink href={link.href}>{link.label}</FooterLink>
              </li>
            ))}
          </FooterColumn>

          {/* Services */}
          <FooterColumn title="Services">
            {services.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <FooterLink href={service.href}>{service.title}</FooterLink>
              </li>
            ))}
          </FooterColumn>

          {/* Products. The live dot is earned: only a product whose status
              says "Live" gets one, so the column cannot overstate the lineup. */}
          <FooterColumn title="Products">
            {products.map((product) => (
              <li key={product.name} className="flex items-center gap-2">
                {product.status === "Live" && (
                  <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                )}
                <FooterLink href={product.href}>{product.name}</FooterLink>
              </li>
            ))}
            <li className="pt-2">
              <FooterLink href="/projects?filter=case-studies">Case studies</FooterLink>
            </li>
            <li>
              <FooterLink href="/blog">Writing</FooterLink>
            </li>
          </FooterColumn>
        </GsapStagger>

        <Wordmark />

        {/* Bottom padding keeps Back to top clear of the fixed button row. */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-border)] pt-5 pb-[calc(3.5rem+env(safe-area-inset-bottom))] text-xs text-[var(--color-text-faint)] sm:flex-row">
          <p className="font-mono">
            © {new Date().getFullYear()} AsNexa Technologies
          </p>
          <p className="font-mono uppercase tracking-wider">
            {profile.country}, working worldwide
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ *
 * CtaRow: the last chance to convert, before the sitemap links.
 * ------------------------------------------------------------------ */
function CtaRow() {
  return (
    <div className="relative border-b border-[var(--color-border)]">
      <div className="mx-auto flex max-w-[1560px] flex-col items-start gap-5 px-6 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Next step
          </p>
          <h2 className="mt-3 max-w-xl font-display text-2xl font-semibold leading-tight sm:text-3xl">
            Have a Workflow That Should Be Running Itself?
          </h2>
        </div>
        <Magnetic strength={0.28}>
          <Link
            href="/contact"
            className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--color-accent-fill)] px-7 font-mono text-xs uppercase tracking-wider text-[var(--color-on-accent)] transition-colors hover:bg-[var(--color-accent-fill-hover)]"
          >
            Get Your Project Done
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Magnetic>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * ServiceRibbon: slow marquee of what's on offer.
 * ------------------------------------------------------------------ */
function ServiceRibbon() {
  const items = services.map((s) => s.title);
  const track = [...items, ...items];

  return (
    <div className="marquee-track relative overflow-hidden border-b border-[var(--color-border)] py-2.5">
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {track.map((item, i) => (
          <span
            key={`${item}-${i}`}
            aria-hidden={i >= items.length || undefined}
            className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-faint)]"
          >
            {item}
            <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Wordmark: the name as an endless marquee. Two identical tracks slide
 * by half the pair's width, so the seam never lands in the viewport.
 * Outline glyphs by default; every other repeat is filled with accent so
 * the strip reads as motion rather than as a wall of text.
 * ------------------------------------------------------------------ */
function Wordmark() {
  const track = Array.from({ length: 4 }, (_, i) => i);

  return (
    <div
      aria-hidden
      className="marquee-track relative mt-10 select-none overflow-hidden leading-none [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-10">
            {track.map((i) => (
              <span key={i} className="flex items-center gap-10">
                <span
                  className={cn(
                    "block font-display text-[9vw] font-bold leading-[0.85] tracking-tight lg:text-[5.5rem]",
                    i % 2 === 0
                      ? "wordmark-outline"
                      : "text-[var(--color-accent)] opacity-90",
                  )}
                >
                  {WORDMARK}
                </span>
                <span className="h-3 w-3 shrink-0 rounded-full bg-[var(--color-accent)] opacity-70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Column + link primitives.
 * ------------------------------------------------------------------ */
function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]">
        <span className="h-px w-4 bg-[var(--color-accent)]" />
        {title}
      </p>
      <ul className="mt-3 space-y-0">{children}</ul>
    </div>
  );
}

/** Two stacked labels: the top one slides out, the accent one slides in. */
function FooterLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex min-h-8 items-center overflow-hidden text-sm text-[var(--color-text-muted)]",
        className,
      )}
    >
      <span className="relative block overflow-hidden py-0.5">
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full text-[var(--color-accent)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ *
 * BackToTop: smooth scroll, respects reduced motion.
 * ------------------------------------------------------------------ */
function BackToTop() {
  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        })
      }
      className="group flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)] px-4 font-mono text-[11px] uppercase tracking-wider transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
    >
      Back to top
      <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
