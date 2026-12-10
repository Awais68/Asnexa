"use client";

import Image from "next/image";
import { useState } from "react";
import { regions } from "@/content/regions";
import { serviceBySlug } from "@/content/services";
import { preselectService } from "@/lib/brief-store";
import { CtaButton } from "./ui/CtaButton";

const needs = [
  { id: "calls", label: "Too many routine phone calls", service: "ai-voice-agents" },
  { id: "missed", label: "We miss calls after hours", service: "ai-voice-agents" },
  { id: "booking", label: "Booking and rescheduling eats staff time", service: "ai-voice-agents" },
  { id: "chat", label: "Website visitors leave without an answer", service: "ai-chatbots" },
  { id: "leadqual", label: "Leads aren't qualified before sales calls", service: "ai-chatbots" },
  { id: "docs", label: "People can't find answers in our documents", service: "rag-chatbots" },
  { id: "support", label: "Support repeats the same answers all day", service: "rag-chatbots" },
  { id: "leads", label: "Leads and requests get stuck between tools", service: "ai-automation" },
  { id: "dataentry", label: "Too much copy-paste and manual data entry", service: "ai-automation" },
  { id: "invoices", label: "Invoices, forms and PDFs are processed by hand", service: "ai-automation" },
  { id: "assistant", label: "Our AI assistant can't reach our internal tools", service: "mcp-integrations" },
  { id: "site", label: "We need a new website or web app", service: "web-development" },
  { id: "app", label: "We need a mobile app", service: "mobile-app-development" },
  { id: "unsure", label: "Not sure yet, want advice", service: "ai-consulting" },
] as const;

const field = "mt-1.5 block min-h-12 w-full rounded-xl border border-ink/15 bg-paper px-3 text-ink";

/**
 * Recommends a starting service and routes to the brief. It makes no claims
 * about local offices, partners or support hours.
 */
export function MarketHelper() {
  const [place, setPlace] = useState("");
  const [need, setNeed] = useState("");
  const rec = needs.find((n) => n.id === need);
  const svc = rec ? serviceBySlug(rec.service) : undefined;
  const region = regions.find((r) => r.code === place.split(":")[0]);

  return (
    <div className="grid overflow-hidden rounded-[1.75rem] border border-ink/8 bg-white lg:grid-cols-[1fr_1fr]">
      <div className="p-6 sm:p-8">
        <h3 className="font-display text-2xl font-medium text-ink">Find a Starting Point</h3>
        <p className="mt-1 text-sm text-ink-2">Two quick choices. Nothing is sent anywhere.</p>
        <div className="mt-6 grid gap-4">
          <label className="block">
            <span className="text-sm font-semibold text-ink">Where is your team?</span>
            <select value={place} onChange={(e) => setPlace(e.target.value)} className={field}>
              <option value="">Choose a country or region</option>
              {regions.map((r) => (
                <optgroup key={r.code} label={r.name}>
                  {r.countries.map((c) => (
                    <option key={c} value={`${r.code}:${c}`}>
                      {c}
                    </option>
                  ))}
                  <option value={`${r.code}:`}>Elsewhere in {r.name}</option>
                </optgroup>
              ))}
              <option value="other:">Somewhere else</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-ink">What&apos;s the main problem?</span>
            <select value={need} onChange={(e) => setNeed(e.target.value)} className={field}>
              <option value="">Choose one</option>
              {needs.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <div aria-live="polite" className="relative isolate flex min-h-[320px] flex-col justify-center overflow-hidden p-6 sm:p-8">
        <Image
          src="/agentic-ai/robot-human-analytics.webp"
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="-z-20 object-cover"
        />
        {/* Ink scrim so the copy keeps contrast over the photograph. */}
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0d0820]/70" />
        {svc ? (
          <>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-lilac-2">Suggested starting point</p>
            <p className="mt-1 font-display text-3xl font-medium text-white">{svc.name}</p>
            <p className="mt-2 text-white/85">{svc.summary}</p>
            <p className="mt-3 text-sm text-white/80">
              {region ? region.collaboration : "Remote collaboration, with meeting times agreed for your time zone."}
            </p>
            <div className="mt-6">
              <CtaButton onClick={() => preselectService(svc.slug)}>Start a brief for {svc.name}</CtaButton>
            </div>
          </>
        ) : (
          <p className="font-display text-2xl italic text-white">Pick a problem and we&apos;ll suggest where to begin.</p>
        )}
      </div>
    </div>
  );
}
