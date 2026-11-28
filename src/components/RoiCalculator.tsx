"use client";

import { useId, useMemo, useState } from "react";
import { preselectService } from "@/lib/brief-store";
import { CtaButton } from "./ui/CtaButton";

const currencies = { USD: "$", CAD: "C$", GBP: "£", EUR: "€", AED: "AED " } as const;
type Currency = keyof typeof currencies;

const workloads = [
  { id: "calls", label: "Phone calls", service: "ai-voice-agents" },
  { id: "chats", label: "Chats & emails", service: "ai-chatbots" },
  { id: "tasks", label: "Back-office tasks", service: "ai-automation" },
] as const;

interface Field {
  key: "volume" | "minutes" | "rate" | "share" | "running" | "build";
  label: string;
  min: number;
  max: number;
  step: number;
  unit?: "money" | "pct" | "min";
  hint: string;
}

const fields: Field[] = [
  { key: "volume", label: "Volume per month", min: 100, max: 30000, step: 100, hint: "Calls, chats or tasks your team handles." },
  { key: "minutes", label: "Minutes each takes today", min: 1, max: 45, step: 1, unit: "min", hint: "Including notes and follow-up." },
  { key: "rate", label: "Staff cost per hour", min: 8, max: 150, step: 1, unit: "money", hint: "Fully loaded: wage plus overheads." },
  { key: "share", label: "Share AI can fully handle", min: 5, max: 85, step: 5, unit: "pct", hint: "Be conservative. Edge cases go to people." },
  { key: "running", label: "AI running cost per month", min: 0, max: 15000, step: 50, unit: "money", hint: "Model usage, telephony, hosting, support." },
  { key: "build", label: "One-time build cost", min: 0, max: 150000, step: 500, unit: "money", hint: "Discovery, build and launch." },
];

const defaults = { volume: 3000, minutes: 6, rate: 30, share: 40, running: 900, build: 18000 };

/**
 * Back-of-envelope ROI from the visitor's own numbers. Pure arithmetic in the
 * browser; nothing is sent. Copy is explicit that this is not a quote.
 */
export function RoiCalculator() {
  const id = useId();
  const [v, setV] = useState(defaults);
  const [cur, setCur] = useState<Currency>("USD");
  const [workload, setWorkload] = useState<(typeof workloads)[number]["id"]>("calls");
  const sym = currencies[cur];

  const r = useMemo(() => {
    const hours = (v.volume * (v.share / 100) * v.minutes) / 60;
    const gross = hours * v.rate;
    const net = gross - v.running;
    const payback = net > 0 ? v.build / net : null;
    const year1 = net * 12 - v.build;
    const roi = v.build + v.running * 12 > 0 ? (year1 / (v.build + v.running * 12)) * 100 : null;
    return { hours, gross, net, payback, year1, roi };
  }, [v]);

  const money = (n: number) =>
    `${n < 0 ? "−" : ""}${sym}${Math.abs(Math.round(n)).toLocaleString("en-US")}`;
  const fmt = (f: Field, n: number) =>
    f.unit === "money" ? money(n) : f.unit === "pct" ? `${n}%` : f.unit === "min" ? `${n} min` : n.toLocaleString("en-US");

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-ink/8 bg-white shadow-[0_40px_90px_-50px_rgba(40,20,110,0.45)] lg:grid-cols-[1.15fr_1fr]">
      <div className="p-6 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex rounded-full bg-lav p-1" role="radiogroup" aria-label="What would AI handle?">
            {workloads.map((w) => (
              <button
                key={w.id}
                type="button"
                role="radio"
                aria-checked={workload === w.id}
                onClick={() => setWorkload(w.id)}
                className={`min-h-10 rounded-full px-4 text-sm font-semibold transition-colors ${
                  workload === w.id ? "bg-ink text-white" : "text-ink-2 hover:text-ink"
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-ink-2">
            Currency
            <select
              value={cur}
              onChange={(e) => setCur(e.target.value as Currency)}
              className="min-h-10 rounded-full border border-ink/15 bg-paper px-3 text-ink"
            >
              {Object.keys(currencies).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {fields.map((f) => {
            const val = v[f.key];
            const fill = ((val - f.min) / (f.max - f.min)) * 100;
            return (
              <div key={f.key}>
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor={`${id}-${f.key}`} className="text-sm font-semibold text-ink">
                    {f.label}
                  </label>
                  <output htmlFor={`${id}-${f.key}`} className="font-mono text-sm font-medium tabular-nums text-violet">
                    {fmt(f, val)}
                  </output>
                </div>
                <input
                  id={`${id}-${f.key}`}
                  type="range"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={val}
                  onChange={(e) => setV((p) => ({ ...p, [f.key]: Number(e.target.value) }))}
                  className="range mt-3"
                  style={{ "--fill": `${fill}%` } as React.CSSProperties}
                  aria-describedby={`${id}-${f.key}-hint`}
                />
                <p id={`${id}-${f.key}-hint`} className="mt-1.5 text-xs text-ink-3">
                  {f.hint}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="on-dark relative isolate flex flex-col bg-plum p-6 text-white sm:p-9">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-40 [background:radial-gradient(70%_50%_at_100%_0%,rgba(185,164,255,0.35),transparent_70%)]"
        />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-lilac-2">Estimated monthly impact</p>
        <div aria-live="polite" className="mt-4">
          <p className="font-display text-5xl font-medium tracking-tight tabular-nums sm:text-6xl">{money(r.net)}</p>
          <p className="mt-1 text-white/70">net saving per month, after running costs</p>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
          {[
            { k: "Staff hours freed", val: `${Math.round(r.hours).toLocaleString("en-US")} h` },
            { k: "Gross saving", val: money(r.gross) },
            { k: "Payback", val: r.payback === null ? "Not yet" : r.payback < 1 ? "< 1 month" : `${r.payback.toFixed(1)} months` },
            { k: "First-year return", val: r.roi === null ? "–" : `${Math.round(r.roi)}%` },
          ].map((s) => (
            <div key={s.k} className="bg-plum-2/80 p-4">
              <dt className="text-xs text-white/60">{s.k}</dt>
              <dd className="mt-1 font-display text-2xl font-medium tabular-nums">{s.val}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 text-sm leading-relaxed text-white/60">
          First-year net: <span className="font-semibold text-white">{money(r.year1)}</span>. This is arithmetic on your
          inputs, not a quote or a promised result. We firm it up with real numbers during discovery.
        </p>
        <div className="mt-auto pt-8">
          <CtaButton
            tone="light"
            onClick={() => preselectService(workloads.find((w) => w.id === workload)!.service)}
          >
            Check these numbers with us
          </CtaButton>
        </div>
      </div>
    </div>
  );
}
