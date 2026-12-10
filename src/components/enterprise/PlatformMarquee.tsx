import { platforms } from "@/content/enterprise-ai";

export function PlatformMarquee() {
  return (
    <section aria-labelledby="ent-platforms" className="border-y border-line bg-surface py-8">
      <h2 id="ent-platforms" className="text-center text-sm text-muted">
        Built to Plug Into the Platforms You Already Run
      </h2>
      <div className="marquee mt-5 overflow-hidden">
        <ul className="marquee__track gap-14 pr-14" aria-label="Example platforms">
          {[...platforms, ...platforms].map((p, i) => (
            <li
              key={`${p}-${i}`}
              aria-hidden={i >= platforms.length || undefined}
              className="whitespace-nowrap font-display text-2xl font-medium text-faint"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
