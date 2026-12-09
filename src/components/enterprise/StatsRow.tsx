import { commitments } from "@/content/enterprise-ai";

export function StatsRow() {
  return (
    <section aria-labelledby="ent-stats" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-soft">Built-in by default</p>
          <h2 id="ent-stats" className="mt-3 font-display text-[2rem] font-medium leading-[1.1] tracking-[-0.02em] sm:text-5xl">
            Controls you can point to on day one.
          </h2>
        </div>
        <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {commitments.map((c) => (
            <li key={c.label} data-stagger-item data-glass className="lglass overflow-hidden rounded-[1.75rem] p-7">
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 -z-10 size-36 rounded-full bg-accent-2/20 blur-3xl"
              />
              <p className="font-display text-6xl font-semibold tracking-tight text-accent-soft" data-count={c.value} data-suffix={c.suffix}>
                {c.value}
                {c.suffix}
              </p>
              <h3 className="mt-4 text-lg font-semibold">{c.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
