"use client";

import { useCallback, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Copy, Info, PencilLine } from "lucide-react";
import { services, serviceBySlug } from "@/content/services";
import { industries } from "@/content/industries";
import { regions } from "@/content/regions";
import { useSelectedService } from "@/lib/brief-store";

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
}
const empty: Brief = { service: "", industry: "", market: "", stage: "idea", goal: "", timeline: timelines[0] };

/**
 * Honest, frontend-only project brief. It assembles a summary the visitor can
 * copy. No contact endpoint is connected, so nothing is sent or stored, and
 * the UI says so plainly.
 */
export function ProjectBrief() {
  const id = useId();
  const reduce = useReducedMotion();
  const selected = useSelectedService();
  const [brief, setBrief] = useState<Brief>(empty);
  const [view, setView] = useState<"form" | "summary">("form");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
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

  const summary = [
    `Project brief for AsNexa Technologies`,
    `Service: ${serviceBySlug(brief.service)?.name ?? "Not sure yet"}`,
    `Industry: ${industries.find((i) => i.slug === brief.industry)?.name ?? (brief.industry === "other" ? "Other" : "Not specified")}`,
    `Market: ${regions.find((r) => r.code === brief.market)?.name ?? (brief.market === "other" ? "Other" : "Not specified")}`,
    `Starting from: ${stages.find((s) => s.id === brief.stage)?.label}`,
    `Timeline: ${brief.timeline}`,
    ``,
    `Goal:`,
    brief.goal.trim(),
  ].join("\n");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (brief.goal.trim().length < 20) {
      setError("Add a sentence or two (at least 20 characters) about what you want to achieve.");
      document.getElementById(`${id}-goal`)?.focus();
      return;
    }
    setError("");
    setView("summary");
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

  const field = "mt-1.5 block min-h-12 w-full rounded-xl border border-ink/15 bg-white px-3 text-ink";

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
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-ink">Service</span>
              <select value={brief.service} onChange={set("service")} className={field}>
                <option value="">Not sure yet</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
              {selected && brief.service === selected && (
                <span className="mt-1.5 inline-flex items-center gap-1 text-sm text-violet">
                  <Check aria-hidden="true" className="size-4" /> Preselected from your last click
                </span>
              )}
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-ink">Industry</span>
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
              <span className="text-sm font-semibold text-ink">Market</span>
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
              <legend className="text-sm font-semibold text-ink">Starting from</legend>
              <div className="mt-1.5 grid gap-2 sm:grid-cols-3">
                {stages.map((s) => (
                  <label
                    key={s.id}
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-ink/15 bg-white px-3 has-[:checked]:border-violet has-[:checked]:bg-lav has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-violet"
                  >
                    <input
                      type="radio"
                      name={`${id}-stage`}
                      value={s.id}
                      checked={brief.stage === s.id}
                      onChange={set("stage")}
                      className="size-4 accent-violet"
                    />
                    <span className="text-sm text-ink">{s.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-ink">What do you want to achieve?</span>
              <textarea
                id={`${id}-goal`}
                value={brief.goal}
                onChange={set("goal")}
                rows={4}
                aria-invalid={!!error}
                aria-describedby={`${id}-goal-hint${error ? ` ${id}-goal-err` : ""}`}
                className="mt-1.5 block w-full rounded-xl border border-ink/15 bg-white p-3 text-ink"
                placeholder="e.g. Answer after-hours booking calls and send the front desk a summary each morning."
              />
              <span id={`${id}-goal-hint`} className="mt-1.5 block text-sm text-ink-3">
                Please leave out personal, patient, client or confidential details.
              </span>
              {error && (
                <span id={`${id}-goal-err`} className="mt-1 block text-sm font-semibold text-[#B42318]">
                  {error}
                </span>
              )}
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-ink">Timeline</span>
              <select value={brief.timeline} onChange={set("timeline")} className={field}>
                {timelines.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-violet px-6 font-semibold text-white shadow-[0_16px_32px_-14px_rgba(86,50,207,0.9)] hover:bg-violet-700"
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
            <h3 id={`${id}-summary-title`} className="font-display text-2xl font-semibold text-ink">
              Your brief is ready to copy
            </h3>
            <p className="mt-1 text-ink-2">It has not been sent anywhere. Copy it and keep it handy for your first conversation with us.</p>
            <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap rounded-2xl bg-plum p-5 font-mono text-sm leading-relaxed text-white/90">
              {summary}
            </pre>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={copy}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-violet px-5 font-semibold text-white hover:bg-violet-700"
              >
                {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
                {copied ? "Copied" : "Copy brief"}
              </button>
              <button
                type="button"
                onClick={() => setView("form")}
                className="clay-chip inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold text-ink"
              >
                <PencilLine aria-hidden="true" className="size-4" /> Edit
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {copied ? "Brief copied to clipboard." : ""}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <p id={`${id}-note`} className="mt-6 flex items-start gap-2 rounded-xl bg-lav p-3 text-sm text-ink-2">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-violet" />
        Preview mode: online submission isn&apos;t connected yet, so nothing you enter here is sent or stored.
      </p>
    </div>
  );
}
