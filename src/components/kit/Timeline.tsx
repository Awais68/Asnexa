import type { Phase } from "@/content/ds/kit-types";

/**
 * Process timeline, 5–7 phases. Two variants:
 *
 *  rail     a single left spine — the right choice inside a column
 *  center   the spine runs down the middle from md up, phases alternating
 *
 * The spine is decorative; the phases are an <ol>, so the sequence is conveyed
 * by structure rather than by colour or position alone.
 *
 * For the pinned-intro treatment see Archetype F: wrap the section in
 * [data-pin] and the intro column in [data-pin-target].
 */
export function Timeline({
  phases,
  label,
  variant = "center",
}: {
  phases: Phase[];
  label?: string;
  variant?: "rail" | "center";
}) {
  const centered = variant === "center";

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className={`tl-spine absolute bottom-2 top-2 w-px left-[1.3rem] ${centered ? "md:left-1/2" : ""}`}
      />
      <ol data-stagger aria-label={label} className="space-y-6">
        {phases.map((p, i) => (
          <li
            key={p.title}
            className={`relative pl-14 ${
              centered
                ? "md:grid md:grid-cols-2 md:gap-12 md:pl-0 md:[&:nth-child(even)>div]:col-start-2"
                : ""
            }`}
          >
            <div className={centered ? "md:px-2" : ""}>
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1 grid size-11 place-items-center rounded-full border border-white/15 bg-navy-3 font-mono text-sm text-cyan ${
                  centered ? "md:left-1/2 md:-translate-x-1/2" : ""
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div data-stagger-item data-glass className="lglass glass-distort rounded-glass p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-d3 font-medium leading-tight text-cream">{p.title}</h3>
                  {p.duration && <span className="font-mono text-xs text-cream-3">{p.duration}</span>}
                </div>
                <p className="mt-3 leading-relaxed text-cream-2">{p.body}</p>
                <p className="mt-4 flex flex-wrap items-baseline gap-2 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-cream-2">
                  <span className="font-mono text-eyebrow uppercase text-cyan-soft">Output</span>
                  {p.output}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
