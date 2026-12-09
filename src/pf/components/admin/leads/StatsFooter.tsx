import { PROGRESS_STAGES, type LeadStats } from "@/pf/lib/leads-api";
import { STAGE_STYLES } from "./stageStyles";

/**
 * Total count and a per-stage breakdown, at the bottom of the page.
 *
 * Counts come from a server-side aggregate over the *filtered* set, not from
 * the rows currently on screen — a footer that only counts page one is worse
 * than no footer.
 */
type StatsFooterProps = {
  stats: LeadStats | null;
  filtered: boolean;
  showing: number;
};

export default function StatsFooter({ stats, filtered, showing }: StatsFooterProps) {
  const total = stats?.total ?? 0;
  const byProgress: Record<string, number> = stats?.byProgress || {};
  // A stage bar is meaningless at total 0 and dividing by it is worse.
  const max = Math.max(1, ...PROGRESS_STAGES.map((s) => byProgress[s] || 0));

  return (
    <section
      aria-label="Lead totals"
      className="mt-8 rounded-2xl border border-border bg-surface p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <div className="flex items-baseline gap-2.5">
          <span className="font-display text-3xl font-semibold tracking-tight text-text">
            {total.toLocaleString()}
          </span>
          <span className="text-sm text-text-muted">
            {filtered ? "leads match your filters" : "leads in total"}
          </span>
        </div>
        {showing > 0 && (
          <p className="text-sm text-text-faint">
            Showing {showing.toLocaleString()} on this page
          </p>
        )}
      </div>

      <dl className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {PROGRESS_STAGES.map((stage) => {
          const count = byProgress[stage] || 0;
          const style = STAGE_STYLES[stage];
          return (
            <div key={stage} className="rounded-xl border border-border/70 bg-bg p-3">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-text-muted">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} aria-hidden="true" />
                {stage}
              </dt>
              <dd className="mt-1.5 font-display text-xl font-semibold tabular-nums text-text">
                {count.toLocaleString()}
              </dd>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-hover">
                <div
                  className={`h-full rounded-full transition-[width] duration-500 ${style.dot}`}
                  style={{ width: `${(count / max) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
