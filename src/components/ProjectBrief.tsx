"use client";

import { useCallback, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, CheckCircle2, Copy, Info, Loader2, PencilLine } from "lucide-react";
import { services, serviceBySlug } from "@/content/services";
import { industries } from "@/content/industries";
import { regions } from "@/content/regions";
import { useSelectedService } from "@/lib/brief-store";
import { sendMessage } from "@/pf/lib/contact";

const stages = [
  { id: "idea", label: "An idea or problem" },
  { id: "prototype", label: "A prototype or spec" },
  { id: "existing", label: "An existing product to extend" },
];
const timelines = ["Exploring, no fixed date", "Within 1–3 months", "Within 3–6 months", "Later this year"];

interface Brief {
  service: string;
  industry: string;
  market: string;
  stage: string;
  goal: string;
  timeline: string;
  name: string;
  email: string;
}
const empty: Brief = { service: "", industry: "", market: "", stage: "idea", goal: "", timeline: timelines[0], name: "", email: "" };

/**
 * Project brief form that submits to /api/contact and stores
 * the lead in D1 / sends the notification email.
 */
export function ProjectBrief() {
  const id = useId();
  const reduce = useReducedMotion();
  const selected = useSelectedService();
  const [brief, setBrief] = useState<Brief>(empty);
  const [view, setView] = useState<"form" | "summary" | "sent">("form");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "error">("idle");
  const summaryRef = useRef<HTMLDivElement>(null);

  // A service CTA elsewhere on the page preselects the service here
  // (adjusting state during render, per React guidance, instead of an effect).
  const [applied, setApplied] = useState("");
  if (selected !== applied) {
    setApplied(selected);
    if (selected) {
      setBrief((b) => ({ ...b, service: selected }));
      setView("form");
    }
  }

  // Move focus to the summary once it actually mounts (after the exit animation).
  const focusOnMount = useCallback((el: HTMLDivElement | null) => {
    summaryRef.current = el;
    el?.focus();
  }, []);

  const set = <K extends keyof Brief>(k: K) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setBrief((b) => ({ ...b, [k]: e.target.value }));

  const serviceName = serviceBySlug(brief.service)?.name ?? "Not sure yet";
  const industryName = industries.find((i) => i.slug === brief.industry)?.name ?? (brief.industry === "other" ? "Other" : "Not specified");
  const marketName = regions.find((r) => r.code === brief.market)?.name ?? (brief.market === "other" ? "Other" : "Not specified");

  const summary = [
    `Project brief for AsNexa Technologies`,
    `Service: ${serviceName}`,
    `Industry: ${industryName}`,
    `Market: ${marketName}`,
    `Starting from: ${stages.find((s) => s.id === brief.stage)?.label}`,
    `Timeline: ${brief.timeline}`,
    ``,
    `Goal:`,
    brief.goal.trim(),
  ].join("\n");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brief.name.trim()) {
      setError("Please enter your name so we know who to reply to.");
      return;
    }
    if (!brief.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email)) {
      setError("Please enter a valid email address so we can reply.");
      return;
    }
    if (brief.goal.trim().length < 20) {
      setError("Add a sentence or two (at least 20 characters) about what you want to achieve.");
      document.getElementById(`${id}-goal`)?.focus();
      return;
    }
    setError("");
    setView("summary");
  };

  const submitBrief = async () => {
    setSubmitStatus("sending");
    try {
      await sendMessage({
        name: brief.name,
        email: brief.email,
        subject: `Project brief: ${serviceName}`,
        message: summary,
        service: serviceName,
      });
      setSubmitStatus("idle");
      setView("sent");
    } catch {
      setSubmitStatus("error");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const field = "mt-1.5 block min-h-12 w-full rounded-xl border border-line-strong bg-surface px-3 text-text";

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {view === "form" ? (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-5 sm:grid-cols-2"
            aria-describedby={`${id}-note`}
          >
            <div className="grid grid-cols-1 gap-5 sm:col-span-2 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-text">Your name</span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={brief.name}
                  onChange={set("name")}
                  placeholder="Jane Smith"
                  className={field}
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-text">Email address</span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={brief.email}
                  onChange={set("email")}
                  placeholder="you@company.com"
                  className={field}
                />
              </label>
            </div>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-text">Service</span>
              <select value={brief.service} onChange={set("service")} className={field}>
                <option value="">Not sure yet</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
              {selected && brief.service === selected && (
                <span className="mt-1.5 inline-flex items-center gap-1 text-sm text-accent">
                  <Check aria-hidden="true" className="size-4" /> Preselected from your last click
                </span>
              )}
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-text">Industry</span>
              <select value={brief.industry} onChange={set("industry")} className={field}>
                <option value="">Choose one</option>
                {industries.map((i) => (
                  <option key={i.slug} value={i.slug}>
                    {i.name}
                  </option>
                ))}
                <option value="other">Other</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-text">Market</span>
              <select value={brief.market} onChange={set("market")} className={field}>
                <option value="">Choose one</option>
                {regions.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.name}
                  </option>
                ))}
                <option value="other">Other</option>
              </select>
            </label>
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-semibold text-text">Starting from</legend>
              <div className="mt-1.5 grid gap-2 sm:grid-cols-3">
                {stages.map((s) => (
                  <label
                    key={s.id}
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line-strong bg-surface px-3 has-[:checked]:border-accent-2 has-[:checked]:bg-raise-2 has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-accent-2"
                  >
                    <input
                      type="radio"
                      name={`${id}-stage`}
                      value={s.id}
                      checked={brief.stage === s.id}
                      onChange={set("stage")}
                      className="size-4 accent-[var(--accent-2)]"
                    />
                    <span className="text-sm text-text">{s.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-text">What do you want to achieve?</span>
              <textarea
                id={`${id}-goal`}
                value={brief.goal}
                onChange={set("goal")}
                rows={4}
                aria-invalid={!!error}
                aria-describedby={`${id}-goal-hint${error ? ` ${id}-goal-err` : ""}`}
                className="mt-1.5 block w-full rounded-xl border border-line-strong bg-surface p-3 text-text"
                placeholder="e.g. Answer after-hours booking calls and send the front desk a summary each morning."
              />
              <span id={`${id}-goal-hint`} className="mt-1.5 block text-sm text-faint">
                Please leave out personal, patient, client or confidential details.
              </span>
              {error && (
                <span id={`${id}-goal-err`} className="mt-1 block text-sm font-semibold text-danger">
                  {error}
                </span>
              )}
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-text">Timeline</span>
              <select value={brief.timeline} onChange={set("timeline")} className={field}>
                {timelines.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent-2 px-6 font-semibold text-on-accent shadow-[var(--shadow-accent)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Build my brief <ArrowRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="summary"
            ref={focusOnMount}
            tabIndex={-1}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-labelledby={`${id}-summary-title`}
          >
            <h3 id={`${id}-summary-title`} className="font-display text-2xl font-semibold text-text">
              Your Brief Is Ready
            </h3>
            <p className="mt-1 text-muted">Review it below, then send it to us or copy it for later.</p>
            <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap rounded-2xl border border-line bg-panel p-5 font-mono text-sm leading-relaxed text-muted">
              {summary}
            </pre>
            {submitStatus === "error" && (
              <p role="alert" className="mt-3 rounded-xl border border-danger/30 bg-danger/10 p-3 text-sm text-danger">
                Could not send right now. Please try again or copy the brief and email it to us.
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={submitBrief}
                disabled={submitStatus === "sending"}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-2 px-5 font-semibold text-on-accent shadow-[var(--shadow-accent)] transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
              >
                {submitStatus === "sending" ? (
                  <><Loader2 aria-hidden="true" className="size-4 animate-spin" /> Sending</>
                ) : (
                  <><ArrowRight aria-hidden="true" className="size-4" /> Send brief</>
                )}
              </button>
              <button
                type="button"
                onClick={copy}
                className="lglass-thin inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold text-text transition-colors duration-300 hover:bg-raise-2"
              >
                {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
                {copied ? "Copied" : "Copy brief"}
              </button>
              <button
                type="button"
                onClick={() => { setView("form"); setSubmitStatus("idle"); }}
                className="lglass-thin inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold text-text transition-colors duration-300 hover:bg-raise-2"
              >
                <PencilLine aria-hidden="true" className="size-4" /> Edit
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {copied ? "Brief copied to clipboard." : ""}
            </p>
          </motion.div>
        ) : view === "sent" ? (
          <motion.div
            key="sent"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center py-12 text-center"
          >
            <span className="flex size-16 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10">
              <CheckCircle2 className="size-8 text-emerald-400" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-semibold text-text">Brief Sent</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              We&apos;ll reply to your email within 1 business day with a first read on your project.
            </p>
            <button
              type="button"
              onClick={() => { setBrief(empty); setView("form"); setSubmitStatus("idle"); }}
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-6 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-accent"
            >
              Start a new brief
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <p id={`${id}-note`} className="mt-6 flex items-start gap-2 rounded-xl border border-line bg-raise p-3 text-sm text-muted">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
        Your brief is sent securely to our team. We reply within 1 business day.
      </p>
    </div>
  );
}
