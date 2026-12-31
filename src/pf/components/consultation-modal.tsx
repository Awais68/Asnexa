"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Loader2,
  X,
} from "lucide-react";
import { profile, services } from "@/pf/data/site";
import { sendMessage } from "@/pf/lib/contact";
import { trackEvent, trackFormStart, trackFormSubmit, trackFormSuccess } from "@/pf/lib/track";
import { isAssistantOpen, onAssistantOpenChange } from "@/pf/lib/assistant-state";
import { onOpenConsultation, openConsultation } from "@/pf/lib/consultation";
import { Magnetic } from "@/pf/components/motion/gsap-fx";
import { cn } from "@/pf/lib/utils";

const SESSION_KEY = "consultation-popup-seen";
/** Delay before the popup greets a visitor who just landed. */
const AUTO_OPEN_DELAY_MS = 5000;

const BUDGETS = ["< $2k", "$2k – $5k", "$5k – $15k", "$15k+", "Not sure yet"];

const EASE = [0.22, 1, 0.36, 1] as const;

export function ConsultationModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState("auto");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [interest, setInterest] = useState(services[0]?.title ?? "");
  const [budget, setBudget] = useState(BUDGETS[2]);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => setOpen(false), []);

  /* Manual opens from anywhere on the site. */
  useEffect(
    () =>
      onOpenConsultation((from) => {
        setSource(from);
        setOpen(true);
      }),
    []
  );

  /*
   * Auto-open 5s after landing, once per browser session, never on admin
   * or on /contact (that page already shows the same form).
   * Never while the AI assistant is open: the countdown pauses and restarts
   * once the visitor closes it.
   */
  useEffect(() => {
    if (pathname?.startsWith("/admin") || pathname === "/contact") return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = true; // storage blocked, don't nag.
    }
    if (seen) return;

    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (isAssistantOpen()) return;
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          /* ignore */
        }
        unsubscribe();
        setSource("auto");
        setOpen(true);
        trackEvent("consultation_popup_shown", { path: pathname ?? "/" });
      }, AUTO_OPEN_DELAY_MS);
    };
    const unsubscribe = onAssistantOpenChange((assistantOpen) => {
      if (assistantOpen) window.clearTimeout(timer);
      else schedule();
    });
    if (!isAssistantOpen()) schedule();

    return () => {
      window.clearTimeout(timer);
      unsubscribe();
    };
  }, [pathname]);

  /* Escape to close + focus the first field + lock background scroll. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(
      () => firstFieldRef.current?.focus(),
      280
    );
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [open, close]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if ((form.elements.namedItem("company") as HTMLInputElement)?.value) return; // honeypot
    setStatus("sending");

    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const details = (
      form.elements.namedItem("details") as HTMLTextAreaElement
    ).value;

    trackFormSubmit({
      formId: "consultation_modal",
      service: interest,
      budget,
    });

    try {
      await sendMessage({
        name,
        email,
        subject: `Consultation request: ${interest}`,
        message: `Interested in: ${interest}\nBudget range: ${budget}\nOpened from: ${source}\n\n${details}`,
        service: interest,
        budget,
      });
      trackEvent("consultation_request", { service: interest, source });
      trackFormSuccess({
        formId: "consultation_modal",
        service: interest,
        source,
      });
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (pathname?.startsWith("/admin")) return null;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-title"
        >
          <m.button
            type="button"
            aria-label="Close consultation dialog"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
          />

          <m.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-lg text-[var(--color-text-faint)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text)]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr]">
              {/* Pitch panel */}
              <div className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 md:border-b-0 md:border-r sm:p-8">
                <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-30" />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5">
                    <span className="status-dot h-2 w-2 rounded-full bg-[var(--color-online)]" />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)]">
                      {profile.availability}
                    </span>
                  </span>
                  <h2
                    id="consultation-title"
                    className="mt-5 font-display text-2xl font-semibold leading-tight sm:text-3xl"
                  >
                    Book a Free <span className="gradient-text">Consultation</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    30 minutes, no pitch deck. We scope the workflow you want
                    automated, what it realistically costs, and whether AI is
                    even the right answer.
                  </p>
                  <ul className="mt-6 space-y-3">
                    {[
                      "A written scope you own, before any code",
                      "Honest build vs. buy recommendation",
                      "Reply Within 1 Business Day",
                    ].map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm text-[var(--color-text-muted)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                        {line}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                    <CalendarClock className="h-3.5 w-3.5" />
                    {profile.tzAbbr} · Remote, worldwide
                  </div>
                </div>
              </div>

              {/* Form panel */}
              <div className="p-6 sm:p-8">
                {status === "sent" ? (
                  <m.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex h-full flex-col items-center justify-center py-10 text-center"
                  >
                    <CheckCircle2 className="h-12 w-12 text-[var(--color-online)]" />
                    <h3 className="mt-5 font-display text-xl font-semibold">
                      Request Received
                    </h3>
                    <p className="mt-2 max-w-xs text-sm text-[var(--color-text-muted)]">
                      We&apos;ll reply to your email within 1 business day with
                      a couple of time slots.
                    </p>
                    <button
                      type="button"
                      onClick={close}
                      className="mt-7 rounded-full border border-[var(--color-border)] px-6 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                    >
                      Back to the site
                    </button>
                  </m.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    onFocus={() => trackFormStart("consultation_modal")}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field label="Name">
                        <input
                          ref={firstFieldRef}
                          name="name"
                          required
                          autoComplete="name"
                          placeholder="Your name"
                          className={inputClass}
                        />
                      </Field>
                      <Field label="Email">
                        <input
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@company.com"
                          className={inputClass}
                        />
                      </Field>
                    </div>

                    <Field label="What do you need built?" group>
                      <div className="flex flex-wrap gap-2">
                        {services.map((s) => (
                          <button
                            key={s.slug}
                            type="button"
                            onClick={() => setInterest(s.title)}
                            className={cn(
                              "rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors",
                              interest === s.title
                                ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                                : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]/50"
                            )}
                          >
                            {s.title}
                          </button>
                        ))}
                      </div>
                    </Field>

                    <Field label="Budget range" group>
                      <div className="flex flex-wrap gap-2">
                        {BUDGETS.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setBudget(b)}
                            className={cn(
                              "rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors",
                              budget === b
                                ? "border-[var(--color-accent-2)] bg-[var(--color-accent-2-soft)] text-[var(--color-accent-2)]"
                                : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent-2)]/50"
                            )}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </Field>

                    <Field label="The workflow or product">
                      <textarea
                        name="details"
                        required
                        rows={3}
                        placeholder="What runs manually today that shouldn't?"
                        className={cn(inputClass, "resize-none")}
                      />
                    </Field>

                    {/* honeypot */}
                    <input
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                    />

                    <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
                      We use your details to respond to your request. The request is sent through our email provider and may be stored in our lead database. Read the <Link href="/privacy" className="text-[var(--color-accent)] underline">privacy notice</Link>.
                    </p>

                    {status === "error" && (
                      <p
                        role="alert"
                        className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-danger"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        Could not send right now. Email {profile.email} directly.
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Magnetic strength={0.25}>
                        <button
                          type="submit"
                          disabled={status === "sending"}
                          className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--color-accent-fill)] px-7 font-mono text-xs uppercase tracking-wider text-[var(--color-on-accent)] transition-colors hover:bg-[var(--color-accent-fill-hover)] disabled:opacity-60"
                        >
                          {status === "sending" ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Sending
                            </>
                          ) : (
                            <>
                              Book a slot
                              <ArrowRight className="h-4 w-4" />
                            </>
                          )}
                        </button>
                      </Magnetic>
                      <button
                        type="button"
                        onClick={close}
                        className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)] transition-colors hover:text-[var(--color-text)]"
                      >
                        Maybe later
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const inputClass =
  "w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none transition-colors placeholder:text-[var(--color-text-faint)] focus:border-[var(--color-accent)]";

function Field({
  label,
  children,
  /** Button groups can't live inside a <label>, render a labelled group instead. */
  group = false,
}: {
  label: string;
  children: React.ReactNode;
  group?: boolean;
}) {
  const caption = (
    <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
      {label}
    </span>
  );

  if (group) {
    return (
      <div role="group" aria-label={label}>
        {caption}
        {children}
      </div>
    );
  }

  return (
    <label className="block">
      {caption}
      {children}
    </label>
  );
}

/** Small inline trigger reused by CTAs across the site. */
export function ConsultationTrigger({
  children,
  className,
  source = "cta",
}: {
  children: React.ReactNode;
  className?: string;
  source?: string;
}) {
  return (
    <button type="button" onClick={() => openConsultation(source)} className={className}>
      {children}
    </button>
  );
}
