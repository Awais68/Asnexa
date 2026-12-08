"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { CtaButton } from "./ui/CtaButton";
import { megaMenus, simpleLinks, type MegaMenu } from "./nav-data";

type MenuId = MegaMenu["id"];

export function Header() {
  const [open, setOpen] = useState<MenuId | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({});
  const burgerRef = useRef<HTMLButtonElement>(null);
  const pendingTarget = useRef<string | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();
  const baseId = useId();

  const close = useCallback((returnFocus: boolean) => {
    setOpen((current) => {
      if (current && returnFocus) triggerRefs.current[current]?.focus();
      return null;
    });
  }, []);

  const cancelHoverClose = useCallback(() => {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  }, []);

  const openOnHover = useCallback(
    (id: MenuId) => {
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

  // Glass header once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape + outside click for desktop menus.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  // Drawer: Escape, scroll lock and focus return.
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawer(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const burger = burgerRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      const target = pendingTarget.current;
      pendingTarget.current = null;
      if (target) {
        // Navigate after scroll lock is released so the jump actually happens.
        requestAnimationFrame(() => {
          const el = document.querySelector<HTMLElement>(target);
          if (!el) return;
          history.pushState(null, "", target);
          el.scrollIntoView({ block: "start" });
          if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
          el.focus({ preventScroll: true });
        });
      } else {
        burger?.focus();
      }
    };
  }, [drawer]);

  const onTriggerKey = (id: MenuId) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(id);
      requestAnimationFrame(() =>
        document.querySelector<HTMLAnchorElement>(`#${CSS.escape(`${baseId}-${id}`)} a`)?.focus(),
      );
    }
  };

  const activeMenu = megaMenus.find((m) => m.id === open);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || open ? "glass-strong !rounded-none !border-x-0 !border-t-0" : "border-b border-transparent bg-transparent"
      }`}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") closeHoverSoon();
      }}
      onBlur={(e) => {
        // Close when keyboard focus leaves the header entirely.
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) close(false);
      }}
    >
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div
        className="mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
        onPointerEnter={cancelHoverClose}
      >
        <a href="#top" aria-label="AsNexa Technologies home" className="shrink-0 rounded-lg">
          <Logo tone="ink" />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {megaMenus.map((m) => (
              <li key={m.id}>
                <button
                  ref={(el) => {
                    triggerRefs.current[m.id] = el;
                  }}
                  type="button"
                  aria-expanded={open === m.id}
                  aria-controls={`${baseId}-${m.id}`}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") openOnHover(m.id);
                  }}
                  onClick={() => setOpen((cur) => (cur === m.id ? null : m.id))}
                  onKeyDown={onTriggerKey(m.id)}
                  className={`flex min-h-11 items-center gap-1 rounded-full px-4 text-[0.95rem] font-semibold transition-colors ${
                    open === m.id ? "bg-white/80 text-violet" : "text-ink hover:bg-white/60"
                  }`}
                >
                  {m.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-4 transition-transform duration-200 ${open === m.id ? "rotate-180" : ""}`}
                  />
                </button>
              </li>
            ))}
            {simpleLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="flex min-h-11 items-center rounded-full px-4 text-[0.95rem] font-semibold text-ink hover:bg-white/60"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CtaButton size="sm" className="!hidden sm:!inline-flex" />
          <button
            ref={burgerRef}
            type="button"
            className="clay-chip inline-flex size-11 items-center justify-center rounded-full text-ink lg:hidden"
            aria-expanded={drawer}
            aria-controls={`${baseId}-drawer`}
            onClick={() => setDrawer(true)}
          >
            <Menu aria-hidden="true" className="size-5" />
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </div>

      {/* Desktop mega menu */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            key={activeMenu.id}
            id={`${baseId}-${activeMenu.id}`}
            role="region"
            aria-label={`${activeMenu.label} menu`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden px-5 pb-6 sm:px-8 lg:block"
            onPointerEnter={cancelHoverClose}
          >
            <MegaPanel menu={activeMenu} onNavigate={() => close(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawer && (
          <Drawer
            id={`${baseId}-drawer`}
            reduce={!!reduce}
            onClose={() => setDrawer(false)}
            onNavigate={(href) => {
              pendingTarget.current = href;
              setDrawer(false);
            }}
          />
        )}
      </AnimatePresence>
    </header>
  );
}

function MegaPanel({ menu, onNavigate }: { menu: MegaMenu; onNavigate: () => void }) {
  const cols = menu.columns.length;
  return (
    <div className="glass-strong mx-auto mt-2 grid max-w-7xl grid-cols-12 gap-8 rounded-[1.75rem] p-8">
      <div className="col-span-12 -mb-2 flex items-baseline justify-between border-b border-ink/10 pb-4">
        <p className="font-display text-2xl font-semibold text-ink">{menu.label}</p>
        <p className="text-sm text-ink-2">{menu.intro}</p>
      </div>
      <div className={`col-span-8 grid gap-8 ${cols === 3 ? "grid-cols-3" : cols === 2 ? "grid-cols-2" : "grid-cols-2"}`}>
        {menu.columns.map((col) => (
          <div key={col.heading} className={cols === 1 ? "col-span-2" : ""}>
            <p className="mb-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink-3">
              {col.heading}
            </p>
            <ul className={`grid gap-1 ${cols === 1 ? "grid-cols-2" : ""}`}>
              {col.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={onNavigate}
                    className="group block rounded-xl px-3 py-2 transition-colors hover:bg-white"
                  >
                    <span className="flex items-center gap-2 font-semibold text-ink group-hover:text-violet">
                      {l.label}
                      {l.badge && (
                        <span className="rounded-full bg-lav-2 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-ink-2">
                          {l.badge}
                        </span>
                      )}
                    </span>
                    {l.hint && <span className="mt-0.5 block text-sm leading-snug text-ink-2">{l.hint}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <a
        href={menu.featured.href}
        onClick={onNavigate}
        className="group relative col-span-4 flex flex-col justify-end overflow-hidden rounded-2xl bg-plum p-6 text-white"
      >
        <span
          aria-hidden="true"
          className="absolute -right-10 -top-10 size-48 rounded-full bg-lilac/25 transition-transform duration-500 group-hover:scale-110"
        />
        <span className="relative font-mono text-[0.7rem] uppercase tracking-[0.2em] text-lilac-2">
          {menu.featured.eyebrow}
        </span>
        <span className="relative mt-2 font-display text-2xl font-semibold leading-tight">{menu.featured.title}</span>
        <span className="relative mt-2 text-sm text-white/80">{menu.featured.text}</span>
        <span className="relative mt-5 inline-flex items-center gap-2 font-semibold text-lilac-2">
          {menu.featured.cta}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </a>
    </div>
  );
}

function Drawer({
  id,
  onClose,
  onNavigate,
  reduce,
}: {
  id: string;
  onClose: () => void;
  onNavigate: (href: string) => void;
  reduce: boolean;
}) {
  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(href);
  };
  const [group, setGroup] = useState<MenuId | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.querySelector<HTMLElement>("button, a")?.focus();
  }, []);

  // Keep Tab focus inside the drawer while it is open.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const items = panelRef.current.querySelectorAll<HTMLElement>("a, button");
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[60] lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0 bg-plum/40 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        ref={panelRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        onKeyDown={onKeyDown}
        initial={reduce ? { opacity: 0 } : { x: "100%" }}
        animate={reduce ? { opacity: 1 } : { x: 0 }}
        exit={reduce ? { opacity: 0 } : { x: "100%" }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-paper shadow-2xl"
      >
        <div className="flex h-[var(--header-h)] items-center justify-between border-b border-ink/10 px-5">
          <Logo tone="ink" />
          <button
            type="button"
            onClick={onClose}
            className="clay-chip inline-flex size-11 items-center justify-center rounded-full"
          >
            <X aria-hidden="true" className="size-5" />
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-3 py-4">
          <ul className="space-y-1">
            {megaMenus.map((m) => {
              const expanded = group === m.id;
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`${id}-${m.id}`}
                    onClick={() => setGroup(expanded ? null : m.id)}
                    className="flex min-h-12 w-full items-center justify-between rounded-xl px-3 text-left text-lg font-semibold text-ink"
                  >
                    {m.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-5 transition-transform ${expanded ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div
                        id={`${id}-${m.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.22 }}
                        className="overflow-hidden"
                      >
                        {m.columns.map((col) => (
                          <div key={col.heading} className="px-3 pb-3">
                            <p className="mb-1 mt-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink-3">
                              {col.heading}
                            </p>
                            <ul>
                              {col.links.map((l) => (
                                <li key={l.href}>
                                  <a
                                    href={l.href}
                                    onClick={go(l.href)}
                                    className="flex min-h-11 items-center justify-between gap-2 rounded-lg px-2 text-ink-2 hover:bg-lav"
                                  >
                                    {l.label}
                                    {l.badge && (
                                      <span className="rounded-full bg-lav-2 px-2 py-0.5 font-mono text-[0.6rem] uppercase text-ink-2">
                                        {l.badge}
                                      </span>
                                    )}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <a
                          href={m.featured.href}
                          onClick={go(m.featured.href)}
                          className="mx-3 mb-3 flex min-h-11 items-center gap-2 rounded-lg bg-plum px-3 font-semibold text-white"
                        >
                          {m.featured.cta}
                          <ArrowRight aria-hidden="true" className="size-4" />
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
            {simpleLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  className="flex min-h-12 items-center rounded-xl px-3 text-lg font-semibold text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-ink/10 p-5">
          <a
            href="#start"
            onClick={go("#start")}
            className="border-run flex min-h-12 items-center justify-center gap-2 rounded-full bg-violet font-semibold text-white"
          >
            Request a Consultancy Session
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
