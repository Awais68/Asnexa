"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/pf/data/site";
import { ThemeToggle } from "@/pf/components/theme-toggle";
import Image from "next/image";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full pt-[env(safe-area-inset-top)] transition-all duration-300">
      <nav
        data-scrolled={scrolled}
        className="nav-surface mx-auto mt-2 flex h-16 max-w-7xl items-center rounded-2xl border border-[var(--color-border)] px-6 transition-all duration-300 sm:px-8 lg:h-24 lg:px-12"
      >
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/finalLogo.png"
            alt="AsNexa"
            width={96}
            height={96}
            priority
            className="h-12 w-auto object-contain lg:h-16"
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden flex-1 items-center justify-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-wide text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA + theme toggle */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact#consultation-form"
            className="whitespace-nowrap rounded-md bg-[var(--color-accent)] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wide text-[var(--color-on-accent)] transition-opacity hover:opacity-90"
          >
            {/* Full label once there is room; a trimmed one keeps the nav
                from wrapping between the lg and xl breakpoints. */}
            <span className="hidden xl:inline">Request a Consultancy Session</span>
            <span className="xl:hidden">Request Consultancy</span>
          </Link>
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="ml-auto flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            className="flex h-11 w-11 items-center justify-center rounded-lg text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-hover)]"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pf-nav-panel mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[var(--color-border)] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center py-2 text-sm font-medium uppercase tracking-wider text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact#consultation-form"
                onClick={() => setOpen(false)}
                className="mt-2 flex min-h-11 items-center justify-center rounded-md bg-[var(--color-accent)] px-5 text-center font-mono text-xs font-medium uppercase tracking-wide text-[var(--color-on-accent)] transition-opacity hover:opacity-90"
              >
                Request a Consultancy Session
              </Link>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
