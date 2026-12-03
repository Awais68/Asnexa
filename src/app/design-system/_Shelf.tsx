/** Storybook-style framing used only by /design-system. */
export function Shelf({
  id,
  title,
  blurb,
  usage,
  children,
}: {
  id: string;
  title: string;
  blurb: string;
  /** Import path or the one rule that matters most. Rendered as code. */
  usage?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-white/10 py-14">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id={`${id}-h`} className="font-display text-d3 font-medium text-cream">
            {title}
          </h2>
          {usage && (
            <code className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-cyan-soft">
              {usage}
            </code>
          )}
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cream-3">{blurb}</p>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

/** A labelled demo slot inside a shelf. */
export function Slot({
  label,
  note,
  children,
  full = false,
}: {
  label: string;
  note?: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? "" : "mb-8"}>
      <p className="font-mono text-eyebrow uppercase text-cream-3">{label}</p>
      {note && <p className="mt-1 max-w-xl text-xs text-cream-3/80">{note}</p>}
      <div className="mt-4">{children}</div>
    </div>
  );
}

/** Full-bleed frame for a whole layout archetype. */
export function Frame({
  id,
  letter,
  name,
  summary,
  techniques,
  bestFor,
  children,
}: {
  id: string;
  letter: string;
  name: string;
  summary: string;
  techniques: number[];
  bestFor: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-white/10 pt-14">
      <div className="shell">
        <div className="flex items-start gap-5">
          <span
            aria-hidden="true"
            className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(100deg,var(--color-cyan),var(--color-iris))] font-display text-2xl font-semibold text-navy"
          >
            {letter}
          </span>
          <div>
            <h2 id={`${id}-h`} className="font-display text-d3 font-medium text-cream">
              Archetype {letter} — {name}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cream-3">{summary}</p>
            <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-cream-3">
              <div className="flex gap-2">
                <dt className="font-mono uppercase tracking-[0.14em] text-cyan">Clip-path</dt>
                <dd>{techniques.length ? techniques.map((t) => `technique ${t}`).join(" + ") : "none — the 3D scene is the artwork"}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-mono uppercase tracking-[0.14em] text-cyan">Best for</dt>
                <dd>{bestFor}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
      <div className="mt-10 border-y border-dashed border-white/15">{children}</div>
    </section>
  );
}
