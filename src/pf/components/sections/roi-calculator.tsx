"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight, Calculator, Info, RotateCcw } from "lucide-react";
import { GsapCounter, GsapReveal, GsapWords, Magnetic } from "@/pf/components/motion/gsap-fx";
import { SceneBackdrop } from "@/pf/components/three/scene-backdrop";
import { openConsultation } from "@/pf/lib/consultation";
import { loadGsap, useNearViewport } from "@/pf/lib/gsap-loader";
import { prefersReducedMotion } from "@/pf/lib/reduced-motion";
import { trackEvent } from "@/pf/lib/track";
import { cn } from "@/pf/lib/utils";

/* Assumptions, stated openly under the result panel. */
const WORK_WEEKS = 48; // paid weeks per year after leave and holidays
const FTE_HOURS = 1760; // one full-time equivalent, annual hours
const RUN_COST_RATE = 0.12; // models, infra, and upkeep as a share of savings

const DEFAULTS = {
  people: 4,
  hours: 12,
  rate: 25,
  coverage: 65,
  investment: 8000,
};

type Inputs = typeof DEFAULTS;

export function RoiCalculator() {
  const [v, setV] = useState<Inputs>(DEFAULTS);
  const barsRef = useRef<HTMLDivElement>(null);
  const barsNear = useNearViewport(barsRef);

  const set = <K extends keyof Inputs>(key: K, value: number) =>
    setV((prev) => ({ ...prev, [key]: value }));

  const r = useMemo(() => {
    const weeklyManualHours = v.people * v.hours;
    const weeklyAutomatedHours = weeklyManualHours * (v.coverage / 100);
    const annualHoursSaved = weeklyAutomatedHours * WORK_WEEKS;
    const annualGross = annualHoursSaved * v.rate;
    const annualRunCost = annualGross * RUN_COST_RATE;
    const annualNetSavings = annualGross - annualRunCost;
    const monthlyNet = annualNetSavings / 12;
    const paybackMonths = monthlyNet > 0 ? v.investment / monthlyNet : Infinity;
    const yearOneNet = annualNetSavings - v.investment;
    const threeYearNet = annualNetSavings * 3 - v.investment;
    const roiPct = v.investment > 0 ? (yearOneNet / v.investment) * 100 : 0;
    const fte = annualHoursSaved / FTE_HOURS;

    return {
      weeklyManualHours,
      weeklyAutomatedHours,
      annualHoursSaved,
      annualNetSavings,
      paybackMonths,
      threeYearNet,
      roiPct,
      fte,
    };
  }, [v]);

  /* GSAP drives the two comparison bars whenever the inputs move. */
  useEffect(() => {
    const el = barsRef.current;
    if (!el) return;
    const manual = el.querySelector<HTMLElement>("[data-bar='manual']");
    const auto = el.querySelector<HTMLElement>("[data-bar='auto']");
    if (!manual || !auto) return;

    const remaining =
      r.weeklyManualHours > 0
        ? (r.weeklyManualHours - r.weeklyAutomatedHours) / r.weeklyManualHours
        : 0;

    if (prefersReducedMotion()) {
      manual.style.transform = "scaleX(1)";
      auto.style.transform = `scaleX(${remaining})`;
      return;
    }
    if (!barsNear) return;
    let cancelled = false;
    loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      gsap.to(manual, { scaleX: 1, duration: 0.8, ease: "power3.out" });
      gsap.to(auto, { scaleX: remaining, duration: 0.9, ease: "power3.out" });
    });
    return () => {
      cancelled = true;
    };
  }, [barsNear, r.weeklyManualHours, r.weeklyAutomatedHours]);

  const paybackLabel = Number.isFinite(r.paybackMonths)
    ? r.paybackMonths < 1
      ? "< 1"
      : r.paybackMonths.toFixed(1)
    : "—";

  return (
    <section
      id="roi-calculator"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24"
    >
      <SceneBackdrop
        className="opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_0%,transparent_72%)]"
        colors={["#7c6cff", "#4a90ff", "#3ddc97"]}
        count={650}
      />

      <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <GsapReveal y={16}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
              ROI Calculator
            </p>
          </GsapReveal>
          <GsapWords
            text="What is the manual work already costing you?"
            highlight="costing you?"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <GsapReveal y={18} delay={0.1}>
            <p className="mx-auto mt-4 max-w-xl text-[var(--color-text-muted)]">
              Move the sliders to your real numbers. This is the same arithmetic
              I run in the first consultation call, before anyone talks about
              models or tooling.
            </p>
          </GsapReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* ---------------- Inputs ---------------- */}
          <GsapReveal x={-24} y={24}>
            <div className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)]">
                    <Calculator className="h-4 w-4 text-[var(--color-accent)]" />
                  </span>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                    Your Numbers
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setV(DEFAULTS)}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)] transition-colors hover:text-[var(--color-accent)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
              </div>

              <div className="mt-8 space-y-7">
                <Slider
                  label="People doing repetitive work"
                  value={v.people}
                  min={1}
                  max={50}
                  step={1}
                  display={`${v.people} ${v.people === 1 ? "person" : "people"}`}
                  onChange={(n) => set("people", n)}
                />
                <Slider
                  label="Hours per person, per week"
                  value={v.hours}
                  min={1}
                  max={40}
                  step={1}
                  display={`${v.hours} hrs`}
                  onChange={(n) => set("hours", n)}
                />
                <Slider
                  label="Loaded hourly cost"
                  value={v.rate}
                  min={5}
                  max={150}
                  step={1}
                  display={`$${v.rate}/hr`}
                  onChange={(n) => set("rate", n)}
                />
                <Slider
                  label="Share of that work an agent can take"
                  value={v.coverage}
                  min={10}
                  max={95}
                  step={5}
                  display={`${v.coverage}%`}
                  onChange={(n) => set("coverage", n)}
                  accent="var(--color-accent-2)"
                />
                <Slider
                  label="Build investment"
                  value={v.investment}
                  min={1500}
                  max={60000}
                  step={500}
                  display={`$${v.investment.toLocaleString("en-US")}`}
                  onChange={(n) => set("investment", n)}
                  accent="var(--color-online)"
                />
              </div>
            </div>
          </GsapReveal>

          {/* ---------------- Results ---------------- */}
          <GsapReveal x={24} y={24} delay={0.08}>
            <div className="flex h-full flex-col rounded-2xl border border-[var(--color-accent)]/35 bg-[var(--color-surface)] p-6 shadow-[0_0_60px_-30px_var(--color-accent)] sm:p-8">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                Projected First Year
              </h3>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <Stat
                  label="Hours reclaimed / year"
                  value={
                    <GsapCounter live value={Math.round(r.annualHoursSaved)} />
                  }
                  sub={`${r.fte.toFixed(1)} full-time equivalents`}
                />
                <Stat
                  label="Net saving / year"
                  value={
                    <GsapCounter
                      live
                      value={Math.round(r.annualNetSavings)}
                      prefix="$"
                    />
                  }
                  sub="after run costs"
                  accent
                />
                <Stat
                  label="Payback period"
                  value={
                    <>
                      {paybackLabel}
                      <span className="ml-1 font-display text-lg text-[var(--color-text-muted)]">
                        mo
                      </span>
                    </>
                  }
                  sub={`ROI ${Math.round(r.roiPct)}% in year one`}
                />
                <Stat
                  label="3-year net gain"
                  value={
                    <GsapCounter
                      live
                      value={Math.round(r.threeYearNet)}
                      prefix="$"
                    />
                  }
                  sub="one build, three years"
                />
              </div>

              {/* Weekly hours: before vs after */}
              <div ref={barsRef} className="mt-8 space-y-4">
                <BarRow
                  name="manual"
                  caption="Manual hours per week, today"
                  value={`${Math.round(r.weeklyManualHours)} hrs`}
                  className="bg-[var(--color-border)]"
                />
                <BarRow
                  name="auto"
                  caption="Still manual after automation"
                  value={`${Math.round(
                    r.weeklyManualHours - r.weeklyAutomatedHours
                  )} hrs`}
                  className="bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)]"
                />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.25}>
                  <m.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      trackEvent("roi_calculator_cta", {
                        annual_saving: Math.round(r.annualNetSavings),
                      });
                      openConsultation("roi-calculator");
                    }}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--color-accent-fill)] px-7 font-mono text-xs uppercase tracking-wider text-[var(--color-on-accent)] transition-colors hover:bg-[var(--color-accent-fill-hover)]"
                  >
                    Book a consultation
                    <ArrowRight className="h-4 w-4" />
                  </m.button>
                </Magnetic>
                <Link
                  href="/projects?filter=case-studies"
                  className="inline-flex h-12 items-center rounded-full border border-[var(--color-border)] px-6 font-mono text-xs uppercase tracking-wider text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  See real numbers
                </Link>
              </div>

              <p className="mt-6 flex items-start gap-2 border-t border-[var(--color-border)] pt-5 text-xs leading-relaxed text-[var(--color-text-faint)]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                An estimate from your own inputs, not a quote. Assumes{" "}
                {WORK_WEEKS} working weeks a year, {FTE_HOURS.toLocaleString()}{" "}
                hours per full-time equivalent, and {RUN_COST_RATE * 100}% of
                gross savings spent on models, infrastructure, and upkeep.
              </p>
            </div>
          </GsapReveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
  accent = "var(--color-accent)",
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (n: number) => void;
  accent?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-[var(--color-text-muted)]">{label}</span>
        <span
          className="font-mono text-sm font-medium tabular-nums"
          style={{ color: accent }}
        >
          {display}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range-accent mt-3 w-full"
        style={
          {
            "--range-accent": accent,
            "--range-pct": `${pct}%`,
          } as React.CSSProperties
        }
      />
    </label>
  );
}

function Stat({
  label,
  value,
  sub,
  accent = false,
}: {
  label: string;
  value: React.ReactNode;
  sub: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4">
      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
        {label}
      </p>
      <p
        className={cn(
          "mt-2 font-display text-2xl font-semibold tabular-nums sm:text-3xl",
          accent && "text-[var(--color-online)]"
        )}
      >
        {value}
      </p>
      <p className="mt-1 text-xs text-[var(--color-text-muted)]">{sub}</p>
    </div>
  );
}

function BarRow({
  name,
  caption,
  value,
  className,
}: {
  name: string;
  caption: string;
  value: string;
  className?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
          {caption}
        </span>
        <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
          {value}
        </span>
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--color-bg-soft)]">
        <div
          data-bar={name}
          className={cn("h-full w-full origin-left rounded-full", className)}
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
}
