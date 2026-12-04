"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { menus, primaryCta, type SiteLink } from "@/content/ds/navigation";
import { Button } from "./Button";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Sticky liquid-glass navigation. Transparent over a hero, glass once the page
 * scrolls. Mega menus open on click (not hover), close on Escape, outside
 * click and focus loss, and return focus to their trigger.
 *
 * Planned routes carry `ready: false` in the site map and render as inert
 * labels with a "Soon" badge, so the menu can show the whole map without
 * linking into a 404.
 */
export function GlassNav() {
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const burger = useRef<HTMLButtonElement>(null);
  const baseId = useId();

  const close = useCallback((returnFocus: boolean) => {
    setOpen((current) => {
      if (current && returnFocus) triggers.current[current]?.focus();
      return null;
    });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawer(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trigger = burger.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      trigger?.focus();
    };
  }, [drawer]);

  const active = menus.find((m) => m.id === open);

  return (
    <header
      ref={header}
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "lglass-thin !rounded-none border-x-0 border-t-0" : "border-b border-transparent"
      }`}
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) close(false);
      }}
    >
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href="/" aria-label="ASNEXA Technologies home" className="shrink-0 rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {menus.map((m) => {
              const on = open === m.id;
              return (
                <li key={m.id}>
                  <button
                    ref={(el) => {
                      triggers.current[m.id] = el;
                    }}
                    type="button"
                    aria-expanded={on}
                    aria-controls={`${baseId}-${m.id}`}
                    onClick={() => setOpen(on ? null : m.id)}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors ${
                      on ? "bg-raise-2 text-text" : "text-muted hover:bg-raise hover:text-text"
                    }`}
                  >
                    {m.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-4 transition-transform duration-300 ${on ? "rotate-180" : ""}`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Wrapped rather than given `hidden sm:inline-flex` directly: both
              components set their own display utility, and which one wins is
              decided by Tailwind's output order, not by class order. A wrapper
              makes the breakpoint behaviour unambiguous. */}
          <div className="hidden sm:flex">
            <ThemeToggle />
          </div>
          <div className="hidden sm:flex">
            <Button href={primaryCta.href} size="sm">
              {primaryCta.label}
            </Button>
          </div>
          <button
            ref={burger}
            type="button"
            aria-expanded={drawer}
            aria-label={drawer ? "Close menu" : "Open menu"}
            onClick={() => setDrawer((d) => !d)}
            className="lglass-thin inline-flex size-11 items-center justify-center rounded-full text-text lg:hidden"
          >
            {drawer ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      {/* Desktop mega panel */}
      {active && (
        <div
          id={`${baseId}-${active.id}`}
          className="lglass-panel absolute inset-x-0 top-full hidden border-t border-line !rounded-none lg:block"
        >
          <div className="shell grid gap-8 py-10 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="max-w-xl text-sm text-faint">{active.intro}</p>
              <div className="mt-6 grid gap-8 sm:grid-cols-3">
                {active.groups.map((g) => (
                  <div key={g.heading}>
                    <p className="font-mono text-eyebrow uppercase text-accent">{g.heading}</p>
                    <ul className="mt-3 space-y-1">
                      {g.links.map((l) => (
                        <li key={l.label}>
                          <NavItem link={l} onNavigate={() => close(false)} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            {active.featured && (
              <Link
                href={active.featured.href}
                onClick={() => close(false)}
                className="lglass-thin glass-distort group relative isolate flex w-full max-w-xs flex-col justify-end rounded-glass bg-raise p-6 lg:w-72"
              >
                <p className="font-mono text-eyebrow uppercase text-accent">{active.featured.eyebrow}</p>
                <p className="mt-2 font-display text-2xl font-medium leading-tight text-text">
                  {active.featured.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-faint">{active.featured.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent-soft">
                  {active.featured.cta}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {drawer && (
        <div className="lglass-panel absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-line !rounded-none lg:hidden">
          <nav aria-label="Mobile" className="shell space-y-6 py-8">
            {menus.map((m) => (
              <div key={m.id}>
                <p className="font-mono text-eyebrow uppercase text-accent">{m.label}</p>
                <ul className="mt-3 space-y-1">
                  {m.groups.flatMap((g) => g.links).map((l) => (
                    <li key={l.label}>
                      <NavItem link={l} onNavigate={() => setDrawer(false)} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-eyebrow uppercase text-accent">Theme</span>
              <ThemeToggle />
            </div>
            <Button href={primaryCta.href} size="lg" className="w-full">
              {primaryCta.label}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

function NavItem({ link, onNavigate }: { link: SiteLink; onNavigate: () => void }) {
  if (link.ready === false || link.ready === undefined) {
    return (
      <span className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm text-faint">
        {link.label}
        <span className="rounded-full border border-line-strong px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em]">
          Soon
        </span>
      </span>
    );
  }
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      className="flex min-h-11 flex-col justify-center rounded-xl px-3 transition-colors hover:bg-raise-2"
    >
      <span className="text-sm font-medium text-text">{link.label}</span>
      {link.hint && <span className="text-xs text-faint">{link.hint}</span>}
    </Link>
  );
}
