"use client";

import Image from "next/image";
import { GsapReveal, GsapStagger, GsapWords } from "@/pf/components/motion/gsap-fx";

/**
 * Visual capability strip on /services, what actually goes into a build,
 * illustrated. Content-matched artwork lives in /public/agentic-ai.
 */
const CAPABILITIES = [
  {
    title: "Multi-agent orchestration",
    copy: "A planner agent that delegates to specialists, with a shared memory layer so context survives handoffs.",
    image: "/agentic-ai/hero-agent-graph.jpg",
    alt: "Multiple AI agents coordinating tasks across one shared workspace",
    tags: ["OpenAI Agents SDK", "LangGraph", "Task routing"],
  },
  {
    title: "Retrieval on your own data",
    copy: "Vector search over your documents, tickets, and records so answers cite the source instead of guessing.",
    image: "/agentic-ai/rag-as-a-service.jpg",
    alt: "Search over an internal knowledge base returning cited answers",
    tags: ["Qdrant", "Embeddings", "Citations"],
  },
  {
    title: "Human-in-the-loop guardrails",
    copy: "Anything irreversible stops for approval. Everything else runs unattended, with the reasoning kept on record.",
    image: "/agentic-ai/human-in-the-loop.jpg",
    alt: "Person approving an AI-drafted action before it is executed",
    tags: ["Approvals", "Policy checks", "Audit trail"],
  },
  {
    title: "Tool calling into real systems",
    copy: "Agents that actually write to Odoo, Oracle, Slack, and your CRM, not chat windows that produce suggestions.",
    image: "/agentic-ai/agent-tool-calling.jpg",
    alt: "AI agent calling connected business tools and APIs",
    tags: ["REST", "Webhooks", "n8n"],
  },
  {
    title: "Observability from day one",
    copy: "Every run traced: prompt, retrieval, tool call, cost. When output drifts, you can see exactly where.",
    image: "/agentic-ai/agent-observability.jpg",
    alt: "Trace dashboard showing agent runs, latency, and token cost",
    tags: ["Traces", "Evals", "Cost tracking"],
  },
  {
    title: "Deployment that survives you",
    copy: "Containerised, versioned, and documented, so the system keeps running whether or not we are on the call.",
    image: "/agentic-ai/agent-runtime-infra.jpg",
    alt: "Production infrastructure running containerised agent workloads",
    tags: ["Docker", "CI/CD", "Handover docs"],
  },
];

export function AgentCapabilities() {
  return (
    <section className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <GsapReveal y={16}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Inside the build
            </p>
          </GsapReveal>
          <GsapWords
            text="What every engagement actually ships with"
            highlight="actually ships with"
            className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
          />
          <GsapReveal y={18} delay={0.08}>
            <p className="mt-4 text-[var(--color-text-muted)]">
              The same six pieces show up in every serious agent build. Anything
              missing here is where projects quietly stall after the demo.
            </p>
          </GsapReveal>
        </div>

        {/* A diagonal rule introduces the row, so the geometry below reads as
            deliberate rather than as six cards that happen to be cut. */}
        <div aria-hidden="true" className="pf-diag-rule mt-12" />

        <GsapStagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((item, i) => {
            // The cut alternates along the row. On the three-column grid that
            // puts a matched pair either side of the middle card.
            const leaning = i % 2 === 0;
            return (
              <article
                key={item.title}
                className={`group relative isolate flex flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/45 ${
                  leaning ? "pf-clip-notch" : "pf-clip-notch-bl"
                }`}
              >
                <span aria-hidden="true" className="pf-wedge" />

                <div
                  className={`relative aspect-16/10 overflow-hidden ${
                    leaning ? "pf-clip-diag" : "pf-clip-diag-alt"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-transparent to-transparent" />
                </div>

                {/* Hatched triangle tucked into the diagonal the artwork
                    leaves behind, so the negative space is drawn, not empty. */}
                <span
                  aria-hidden="true"
                  className={`pf-hatch pointer-events-none absolute inset-x-0 top-0 h-[calc(62.5%+var(--pf-cut))] ${
                    leaning ? "pf-clip-diag-alt" : "pf-clip-diag"
                  }`}
                />

                <div className="relative flex flex-1 flex-col p-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] tabular-nums text-[var(--color-accent)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                  </div>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {item.copy}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[var(--color-border)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)] transition-colors group-hover:border-[var(--color-accent)]/35"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </GsapStagger>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 hidden h-72 w-72 rounded-full bg-[var(--color-accent)]/10 blur-3xl lg:block"
      />
    </section>
  );
}
