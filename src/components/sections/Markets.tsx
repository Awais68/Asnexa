import { regions } from "@/content/regions";
import { MarketHelper } from "@/components/MarketHelper";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Markets() {
  return (
    <section id="markets" aria-labelledby="markets-title" className="bg-warm py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="markets-title"
          eyebrow="Where we work"
          title={
            <>
              Clients all over the world, <em className="text-violet">one remote team.</em>
            </>
          }
          intro="We work with teams on every continent through video workshops, shared boards and async updates, with meeting times agreed for your time zone up front."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((r, i) => (
            <li
              key={r.code}
              className="group relative overflow-hidden rounded-[1.5rem] border border-ink/8 bg-white p-6 transition-shadow hover:shadow-[0_30px_60px_-40px_rgba(56,30,140,0.5)]"
            >
              <span
                aria-hidden="true"
                className="absolute -right-3 -top-6 font-display text-[6.5rem] font-medium italic leading-none text-lav-2 transition-transform duration-500 group-hover:-translate-y-1"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="relative font-display text-2xl font-medium text-ink">{r.name}</h3>
              <p className="relative mt-1 text-ink-2">{r.collaboration}</p>
              <ul className="relative mt-4 flex flex-wrap gap-1.5">
                {r.countries.map((c) => (
                  <li key={c} className="rounded-full bg-lav px-2.5 py-1 text-[0.78rem] text-ink-2">
                    {c}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-ink-3">Not listed? We still work with you. These are examples, not a limit.</p>
        <div className="mt-12">
          <MarketHelper />
        </div>
      </div>
    </section>
  );
}
