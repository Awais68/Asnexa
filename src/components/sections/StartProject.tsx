import { ProjectBrief } from "@/components/ProjectBrief";
import { Section } from "@/components/kit/Section";
import { GlassCard } from "@/components/kit/GlassCard";

/**
 * Project-brief section. Carried over from the phase-one homepage and
 * refactored onto the kit and the colour tokens; the brief builder itself is
 * unchanged apart from its skin, and still sends nothing anywhere.
 *
 * Keeps the `#start` id, because every CTA written before this refactor —
 * including the ones on the phase-one service pages — points at `/#start`.
 */
export function StartProject() {
  return (
    <Section id="start" labelledBy="start-title">
      <GlassCard padding="lg" radius="lg" interactive className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">Start a project</p>
          <h2 id="start-title" className="mt-3 font-display text-d2 font-medium text-balance text-text">
            Tell us what you want to build.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Answer a few questions and we&apos;ll turn them into a short, structured brief: the same one we use to kick
            off discovery.
          </p>
          <ul className="mt-8 space-y-3 text-muted">
            {["Takes about two minutes", "No account or personal details needed", "You decide when to share it"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="accent-dot size-2 rounded-full" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <ProjectBrief />
          <noscript>
            <p className="mt-4 rounded-xl border border-line bg-raise p-3 text-sm text-muted">
              The brief builder needs JavaScript. Everything else on this page works without it.
            </p>
          </noscript>
        </div>
      </GlassCard>
    </Section>
  );
}
