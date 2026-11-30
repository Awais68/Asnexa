import { platforms } from "@/content/enterprise-ai";

export function PlatformMarquee() {
  return (
    <section aria-labelledby="ent-platforms" className="border-y border-white/8 bg-[var(--navy-2)] py-8">
      <h2 id="ent-platforms" className="text-center font-mono text-[0.7rem] uppercase tracking-[0.28em] text-white/65">
        Built to plug into the platforms you already run
      </h2>
      <div className="marquee mt-6 overflow-hidden">
        <ul className="marquee__track gap-14 pr-14" aria-label="Example platforms">
          {[...platforms, ...platforms].map((p, i) => (
            <li
              key={`${p}-${i}`}
              aria-hidden={i >= platforms.length || undefined}
              className="whitespace-nowrap font-display text-xl font-medium text-white/60"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
