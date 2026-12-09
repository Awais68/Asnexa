import type { Stat } from "@/content/ds/kit-types";

/**
 * Count-up statistic. The final value is in the HTML, so the number is correct
 * before (and without) JavaScript; MotionProvider animates from zero on first
 * view when motion is on.
 *
 * Every figure comes from a content file, never from markup, so the numbers
 * stay editable in one place — and claims that cannot be independently
 * verified are phrased as intent ("by design") rather than as measurement.
 */
export function StatCounter({
  stat,
  align = "left",
  size = "md",
}: {
  stat: Stat;
  align?: "left" | "center";
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "text-4xl",
    md: "text-5xl sm:text-6xl",
    lg: "text-6xl sm:text-7xl",
  } as const;

  const numeric = typeof stat.value === "number";

  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p
        className={`font-display font-semibold tracking-tight accent-text ${sizes[size]}`}
        data-count={numeric ? stat.value : undefined}
        data-suffix={stat.suffix}
        data-prefix={stat.prefix}
      >
        {stat.prefix}
        {stat.value}
        {stat.suffix}
      </p>
      {/* A figure's caption, not a section: a <p> keeps it out of the outline. */}
      <p className="mt-4 text-lg font-semibold text-text">{stat.label}</p>
      {stat.note && <p className="mt-2 text-sm leading-relaxed text-faint">{stat.note}</p>}
    </div>
  );
}

/** Statistics strip — section 2 of every service and industry page. */
export function StatsStrip({ stats, columns = 3 }: { stats: Stat[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: "sm:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" } as const;
  return (
    <ul data-stagger className={`grid gap-5 ${cols[columns]}`}>
      {stats.map((s) => (
        <li
          key={s.label}
          data-stagger-item
          data-glass
          className="lglass glass-distort relative isolate overflow-hidden rounded-glass p-7"
        >
          <div aria-hidden="true" className="absolute -right-10 -top-10 -z-10 size-36 rounded-full bg-accent-2/25 blur-3xl" />
          <StatCounter stat={s} />
        </li>
      ))}
    </ul>
  );
}
