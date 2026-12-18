import Image from "next/image";
import { commitments } from "@/content/enterprise-ai";
import { titleCase } from "@/lib/title-case";

/**
 * Controls you can point to on day one. A data-bars photograph sits behind
 * the row under the page's own ground veil (the same treatment as the home
 * page's Orbit backdrop), so the section carries texture without losing the
 * light theme.
 */
export function StatsRow() {
  return (
    <section aria-labelledby="ent-stats" className="section relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/redesign/ent/data-bars.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[var(--orbit-veil)]" />
      </div>
      <div className="shell">
        <div data-reveal className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">Built in by default</p>
            <h2 id="ent-stats" className="mt-3 font-display text-d2 font-medium text-balance text-text">
              Controls You Can Point to on Day One.
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-relaxed text-muted lg:justify-self-end">
            These ship with the first release, not a later phase. They are what your security and audit teams will ask
            to see.
          </p>
        </div>
        <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {commitments.map((c, i) => (
            <li
              key={c.label}
              data-stagger-item
              data-glass
              className={`lglass-thin glass-distort relative overflow-hidden rounded-[1.75rem] p-7 ${i === 0 ? "md:translate-y-6" : i === 2 ? "md:-translate-y-6" : ""}`}
            >
              <p className="font-display text-6xl font-semibold tracking-tight text-accent-2-text" data-count={c.value} data-suffix={c.suffix}>
                {c.value}
                {c.suffix}
              </p>
              <h3 className="mt-4 text-lg font-semibold text-text">{titleCase(c.label)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
