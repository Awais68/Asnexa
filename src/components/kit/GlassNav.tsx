"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { directLinks, menus, primaryCta, type SiteLink } from "@/content/ds/navigation";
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
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const baseId = useId();

  const close = useCallback((returnFocus: boolean) => {
    setOpen((current) => {
      if (current && returnFocus) triggers.current[current]?.focus();
      return null;
    });
  }, []);

  /* Pointer-open with a short grace period, so crossing the gap between a
     trigger and the panel (or between two triggers) never closes the menu
     mid-move. Touch pointers are ignored: on a phone a tap would otherwise
     open on `pointerenter` and immediately close again on `click`. */
  const cancelHoverClose = useCallback(() => {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  }, []);

  const openOnHover = useCallback(
    (id: string) => {
      cancelHoverClose();
      setOpen((current) => (current === id ? current : id));
    },
    [cancelHoverClose],
  );

  const closeHoverSoon = useCallback(() => {
    cancelHoverClose();
    hoverTimer.current = setTimeout(() => setOpen(null), 140);
  }, [cancelHoverClose]);

  useEffect(() => cancelHoverClose, [cancelHoverClose]);

  /* The bar only has two states, so this listener does not need to run React
     on every scroll event. It is coalesced into one rAF — the handler itself
     does nothing but set a flag — and the state is only written when the
     threshold is actually crossed, so a full-page scroll causes two renders
     rather than hundreds. */
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const next = window.scrollY > 8;
      setScrolled((current) => (current === next ? current : next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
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
  /* The bar is "raised" once the page scrolls or a menu opens — the same flag
     that turns the glass solid. Transparent over the dark hero, the labels are
     white; raised over the theme surface, they take the theme foreground
     (near-black in light, near-white in dark). Hover / open tints light blue. */
  const raised = scrolled || !!open;
  /* Over the hero the bar has no fill, so the label takes the theme's own
     off-surface colour (`--nav-label`: deep navy on the light deck, near-white
     on the dark one) rather than a hue hard-coded for one theme. Once raised
     the bar has its own solid surface and the labels take `--text`. */
  const labelColor = raised ? "text-text" : "text-[var(--nav-label)]";

  return (
    <header
      ref={header}
      className="sticky top-0 z-50 px-3 pt-2 sm:px-5"
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") closeHoverSoon();
      }}
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) close(false);
      }}
    >
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div
        className="nav-bar mx-auto flex h-[var(--header-h)] max-w-[1500px] items-center justify-between gap-3 rounded-[1.4rem] px-2.5 sm:px-4"
        data-raised={scrolled || !!open}
        onPointerEnter={cancelHoverClose}
      >
        <Link href="/" className="shrink-0 rounded-xl px-1.5">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-0.5 rounded-full p-1">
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
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") openOnHover(m.id);
                    }}
                    onFocus={() => cancelHoverClose()}
                    onClick={() => setOpen(on ? null : m.id)}
                    className={`nav-trigger inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-[0.98rem] font-semibold tracking-[-0.01em] transition-[background-color,color,transform] duration-300 ${
                      on ? "bg-raise-2 text-[var(--nav-label-hover)]" : `${labelColor} hover:scale-110 hover:bg-raise hover:text-[var(--nav-label-hover)]`
                    }`}
                  >
                    {m.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-3.5 opacity-70 transition-transform duration-300 ${on ? "rotate-180" : ""}`}
                    />
                  </button>
                </li>
              );
            })}
            {directLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`nav-trigger inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3 text-[0.98rem] font-semibold tracking-[-0.01em] transition-[background-color,color,transform] duration-300 ${labelColor} hover:scale-110 hover:bg-raise hover:text-[var(--nav-label-hover)]`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Wrapped rather than given `hidden sm:inline-flex` directly: both
              components set their own display utility, and which one wins is
              decided by Tailwind's output order, not by class order. A wrapper
              makes the breakpoint behaviour unambiguous. */}
          <ThemeToggle />
          <div className="hidden sm:flex">
            <Button href={primaryCta.href} size="xs" className="border-run" data-cta="nav-primary">
              {primaryCta.label}
            </Button>
          </div>
          <button
            ref={burger}
            type="button"
            aria-expanded={drawer}
            aria-label={drawer ? "Close menu" : "Open menu"}
            onClick={() => setDrawer((d) => !d)}
            className="lglass-thin inline-flex size-11 items-center justify-center rounded-full text-text xl:hidden"
          >
            {drawer ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      {/* Desktop mega panel */}
      {active && (
        <div className="absolute inset-x-0 top-full hidden px-3 pt-2 sm:px-5 xl:block">
          <div
            id={`${baseId}-${active.id}`}
            className="nav-panel mx-auto max-w-[1500px] overflow-hidden rounded-[1.4rem] px-6 py-7"
            onPointerEnter={cancelHoverClose}
          >
            <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
                  <p className="font-display text-2xl font-medium leading-none tracking-[-0.02em] text-text">
                    {active.label}
                  </p>
                  <p className="max-w-md text-sm leading-relaxed text-faint">{active.intro}</p>
                </div>
                <div className={`mt-6 grid gap-8 ${active.groups.length >= 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"}`}>
                  {active.groups.map((g) => (
                    <div key={g.heading}>
                      <p className="font-mono text-eyebrow uppercase text-accent">{g.heading}</p>
                      <ul className="mt-3 space-y-0.5">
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
                  className="lglass-thin glass-distort group relative isolate flex w-full max-w-xs flex-col justify-end rounded-2xl bg-raise p-6 lg:w-72"
                >
                  {active.featured.image && (
                    <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl bg-panel">
                      <Image
                        src={active.featured.image.src}
                        alt={active.featured.image.alt}
                        fill
                        sizes="288px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <p className="font-mono text-eyebrow uppercase text-accent">{active.featured.eyebrow}</p>
                  <p className="mt-2 font-display text-2xl font-medium leading-tight text-text">
                    {active.featured.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-faint">{active.featured.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-soft">
                    {active.featured.cta}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      {drawer && (
        <div className="absolute inset-x-0 top-full px-3 pt-2 sm:px-5 xl:hidden">
          <div className="nav-panel mx-auto max-h-[calc(100dvh-var(--header-h)-1rem)] max-w-[1500px] overflow-y-auto rounded-[1.4rem]">
            <nav aria-label="Mobile" className="space-y-6 px-5 py-6">
              {menus.map((m) => (
                <div key={m.id}>
                  <p className="font-mono text-eyebrow uppercase text-accent">{m.label}</p>
                  <ul className="mt-3 space-y-0.5">
                    {m.groups.flatMap((g) => g.links).map((l) => (
                      <li key={l.label}>
                        <NavItem link={l} onNavigate={() => setDrawer(false)} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <p className="font-mono text-eyebrow uppercase text-accent">Explore</p>
                <ul className="mt-3 space-y-0.5">
                  {directLinks.map((l) => (
                    <li key={l.href}>
                      <NavItem link={l} onNavigate={() => setDrawer(false)} />
                    </li>
                  ))}
                </ul>
              </div>
              <Button href={primaryCta.href} size="sm" className="border-run w-full" data-cta="nav-primary-mobile">
                {primaryCta.label}
              </Button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

function NavItem({ link, onNavigate }: { link: SiteLink; onNavigate: () => void }) {
  if (link.ready === false || link.ready === undefined) {
    return (
      <span className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm text-faint opacity-70">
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
      className="group flex min-h-11 flex-col justify-center rounded-xl px-3 transition-colors hover:bg-raise-2"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-text transition-colors group-hover:text-accent-soft">
          {link.label}
        </span>
        <span
          aria-hidden="true"
          className="-translate-x-1 text-sm text-accent opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
        >
          →
        </span>
      </span>
      {link.hint && <span className="text-xs text-faint">{link.hint}</span>}
    </Link>
  );
}
