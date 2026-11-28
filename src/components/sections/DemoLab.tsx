"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  Database,
  FileText,
  Headphones,
  MessagesSquare,
  Play,
  RotateCcw,
  SkipForward,
  User,
  UserCheck,
} from "lucide-react";
import { askPresets, demoFlows, type DemoFlow, type DemoStep } from "@/content/demos";
import { preselectService } from "@/lib/brief-store";

const STEP_MS = 1100;

const stepIcon: Record<DemoStep["kind"], typeof User> = {
  user: User,
  agent: Headphones,
  system: Database,
  review: UserCheck,
  source: FileText,
};

type Decision = "approve" | "discard" | null;

export function DemoLab() {
  const [active, setActive] = useState<DemoFlow["id"]>("voice");
  const flow = demoFlows.find((f) => f.id === active)!;
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const n = demoFlows.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(demoFlows[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div>
      <div role="tablist" aria-label="Demo flows" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {demoFlows.map((f, i) => {
          const selected = f.id === active;
          return (
            <button
              key={f.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`${baseId}-tab-${f.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(f.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`relative min-h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors ${
                selected ? "text-plum" : "text-white/80 hover:text-white"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId={`${baseId}-pill`}
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{f.tab}</span>
            </button>
          );
        })}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`} className="mt-6">
        {/* key resets run state when switching flows */}
        <FlowRunner key={flow.id} flow={flow} />
      </div>
    </div>
  );
}

function FlowRunner({ flow }: { flow: DemoFlow }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const [decision, setDecision] = useState<Decision>(null);
  const total = flow.steps.length;
  const needsDecision = flow.id === "crm";
  const reviewIndex = flow.steps.findIndex((s) => s.kind === "review");
  const waitingOnReview = needsDecision && shown > reviewIndex && decision === null;
  const done = shown >= total && (!needsDecision || decision !== null);
  const listRef = useRef<HTMLOListElement>(null);

  const advance = useCallback(() => setShown((n) => Math.min(n + 1, total)), [total]);

  const isRunning = running && shown < total;
  useEffect(() => {
    if (!isRunning) return;
    const t = setTimeout(advance, shown === 0 ? 250 : STEP_MS);
    return () => clearTimeout(t);
  }, [isRunning, shown, advance]);

  useEffect(() => {
    const list = listRef.current;
    if (list && shown > 0) list.scrollTo({ top: list.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [shown, reduce]);

  const reset = () => {
    setRunning(false);
    setShown(0);
    setDecision(null);
  };

  const pct = Math.round((Math.min(shown, total) / total) * 100);
  const current = shown > 0 ? flow.steps[shown - 1] : null;

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Main stage */}
      <div className="glass-dark flex min-h-[30rem] flex-col rounded-[1.75rem] p-5 sm:p-7 lg:col-span-7 lg:row-span-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">{flow.title}</h3>
            <p className="mt-1 max-w-lg text-white/75">{flow.intro}</p>
          </div>
          <span className="rounded-full border border-amber-200/40 bg-amber-100/10 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-amber-100">
            Simulation · sample data
          </span>
        </div>

        <ol ref={listRef} className="mt-6 flex-1 space-y-3 overflow-y-auto pr-1 lg:max-h-[24rem]" aria-label="Steps">
          {shown === 0 && (
            <li className="flex h-full min-h-40 items-center justify-center rounded-2xl border border-dashed border-white/20 p-6 text-center text-white/70">
              Press <strong className="mx-1 text-white">Run demo</strong> to play the flow, or step through it.
            </li>
          )}
          <AnimatePresence initial={false}>
            {flow.steps.slice(0, shown).map((s, i) => (
              <motion.li
                key={i}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <StepRow step={s} index={i} />
              </motion.li>
            ))}
          </AnimatePresence>
          {waitingOnReview && (
            <li className="rounded-2xl border border-lilac/40 bg-white/5 p-4">
              <p className="text-sm text-white/85">Your call, reviewer. What should happen to the drafted record?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setDecision("approve")}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-plum"
                >
                  <Check aria-hidden="true" className="size-4" /> Approve (simulated)
                </button>
                <button
                  type="button"
                  onClick={() => setDecision("discard")}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-semibold text-white"
                >
                  Discard
                </button>
              </div>
            </li>
          )}
        </ol>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => (shown >= total ? (reset(), setRunning(true)) : setRunning(true))}
            disabled={isRunning || waitingOnReview}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-lilac px-5 text-sm font-semibold text-plum transition-colors hover:bg-lilac-2 disabled:opacity-50"
          >
            <Play aria-hidden="true" className="size-4" />
            {shown === 0 ? "Run demo" : shown >= total ? "Run again" : isRunning ? "Running…" : "Resume"}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              advance();
            }}
            disabled={shown >= total}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold text-white disabled:opacity-40"
          >
            <SkipForward aria-hidden="true" className="size-4" /> Next step
          </button>
          <button
            type="button"
            onClick={reset}
            disabled={shown === 0}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold text-white disabled:opacity-40"
          >
            <RotateCcw aria-hidden="true" className="size-4" /> Reset
          </button>
          <p className="sr-only" aria-live="polite">
            {current ? `Step ${shown} of ${total}: ${current.label}. ${current.text}` : ""}
            {done ? ` Demo complete. ${flow.result.note}` : ""}
          </p>
        </div>
      </div>

      {/* Progress tile */}
      <div className="glass-dark flex items-center gap-5 rounded-[1.75rem] p-5 lg:col-span-5">
        <ProgressRing pct={pct} />
        <div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-white/60">Progress</p>
          <p className="mt-1 font-display text-2xl font-semibold text-white">
            Step {Math.min(shown, total)} <span className="text-white/50">/ {total}</span>
          </p>
          <p className="mt-1 text-sm text-white/70">{current ? current.label : "Not started"}</p>
        </div>
      </div>

      {/* Sample tiles */}
      <div className="grid grid-cols-3 gap-3 lg:col-span-5">
        {flow.tiles.map((t) => (
          <div key={t.label} className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-white/55">{t.label}</p>
            <p className="mt-1 font-display text-xl font-semibold text-white">{t.value}</p>
          </div>
        ))}
      </div>

      {/* Result tile */}
      <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-5 text-ink lg:col-span-5">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-violet">{flow.result.title}</p>
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="done"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <dl className="mt-3 space-y-2 text-sm">
                {Object.entries(flow.result.rows).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-ink/8 pb-2">
                    <dt className="text-ink-3">{k}</dt>
                    <dd className="text-right font-semibold">{v}</dd>
                  </div>
                ))}
                {decision && (
                  <div className="flex justify-between gap-4 border-b border-ink/8 pb-2">
                    <dt className="text-ink-3">Reviewer decision</dt>
                    <dd className="text-right font-semibold">
                      {decision === "approve" ? "Approved (simulated, nothing saved)" : "Discarded"}
                    </dd>
                  </div>
                )}
              </dl>
              <p className="mt-3 text-[0.8rem] text-ink-2">{flow.result.note}</p>
              <a
                href="#start"
                onClick={() => preselectService(flow.service)}
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-violet"
              >
                Brief us on something like this <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </motion.div>
          ) : (
            <motion.p key="wait" className="mt-3 text-sm text-ink-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {waitingOnReview ? "Waiting for the reviewer's decision." : "The outcome appears here when the flow finishes."}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StepRow({ step, index }: { step: DemoStep; index: number }) {
  const Ico = stepIcon[step.kind];
  const isUser = step.kind === "user";
  const tone =
    step.kind === "source"
      ? "bg-amber-50 text-ink"
      : step.kind === "review"
        ? "bg-lilac/20 text-white ring-1 ring-lilac/40"
        : isUser
          ? "bg-white text-ink"
          : "bg-white/[0.07] text-white ring-1 ring-white/10";
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse text-right" : ""}`}>
      <span
        className={`mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full ${
          isUser ? "bg-white/15 text-white" : "bg-lilac text-plum"
        }`}
        aria-hidden="true"
      >
        <Ico className="size-4" />
      </span>
      <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${tone}`}>
        <p className={`font-mono text-[0.66rem] uppercase tracking-[0.14em] ${step.kind === "source" || isUser ? "text-ink-3" : "text-white/60"}`}>
          <span className="sr-only">Step {index + 1}: </span>
          {step.label}
        </p>
        <p className={`mt-1 leading-relaxed ${step.kind === "source" ? "font-serif italic" : ""}`}>{step.text}</p>
        {step.detail && (
          <dl className="mt-2 grid gap-1 text-left text-[0.8rem]">
            {Object.entries(step.detail).map(([k, v]) => (
              <div key={k} className="flex gap-2">
                <dt className={isUser || step.kind === "source" ? "text-ink-3" : "text-white/55"}>{k}:</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}

function ProgressRing({ pct }: { pct: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" className="size-16 shrink-0 -rotate-90" aria-hidden="true">
      <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="7" />
      <motion.circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke="#B9A4FF"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={c}
        animate={{ strokeDashoffset: c - (pct / 100) * c }}
        initial={false}
        transition={{ duration: 0.4 }}
      />
    </svg>
  );
}

/** Lightweight “Ask AsNexa” panel with deterministic preset answers. */
export function AskAsnexa() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const panelId = useId();
  const answer = picked !== null ? askPresets[picked] : null;

  return (
    <div className="glass-dark rounded-[1.75rem] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-lilac text-plum" aria-hidden="true">
            <MessagesSquare className="size-5" />
          </span>
          <div>
            <h3 className="font-display text-xl font-semibold text-white">Ask AsNexa</h3>
            <p className="text-sm text-white/70">Preset questions with fixed answers. No live AI, nothing stored.</p>
          </div>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white/10"
        >
          <Headphones aria-hidden="true" className="size-4" />
          {open ? "Hide questions" : "Show questions"}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-5 grid gap-5 md:grid-cols-[1fr_1.1fr]">
              <ul className="space-y-2">
                {askPresets.map((p, i) => (
                  <li key={p.q}>
                    <button
                      type="button"
                      aria-pressed={picked === i}
                      onClick={() => setPicked(i)}
                      className={`min-h-11 w-full rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                        picked === i ? "bg-white text-plum" : "bg-white/[0.06] text-white ring-1 ring-white/10 hover:bg-white/10"
                      }`}
                    >
                      {p.q}
                    </button>
                  </li>
                ))}
              </ul>
              <div aria-live="polite" className="min-h-40 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10">
                {answer ? (
                  <motion.div key={picked} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                    <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-lilac-2">Preset answer</p>
                    <p className="mt-2 leading-relaxed text-white">{answer.a}</p>
                    {answer.suggest && (
                      <a
                        href="#start"
                        onClick={() => preselectService(answer.suggest!.service)}
                        className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-lilac-2 hover:text-white"
                      >
                        {answer.suggest.label} <ArrowRight aria-hidden="true" className="size-4" />
                      </a>
                    )}
                  </motion.div>
                ) : (
                  <p className="text-white/70">Pick a question to see the answer.</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
