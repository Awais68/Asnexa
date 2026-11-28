import { techCategories } from "@/content/technology";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechLogo } from "@/components/ui/TechLogo";

const total = techCategories.reduce((n, c) => n + c.items.length, 0);

/** Stack grouped by job. Each tool sits under the problem it solves. */
export function Technology() {
  return (
    <section id="technology" aria-labelledby="technology-title" className="bg-lav py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <SectionHeading
            id="technology-title"
            eyebrow="Our tech"
            title="The right stack for the job, not a logo wall."
            intro="We pick tools per project based on your team, your systems and what needs to last. Here is what we reach for most, grouped by the job it does."
          />
          <p className="font-mono text-sm text-ink-3 lg:text-right">
            {techCategories.length} disciplines · {total}+ tools · examples are illustrative
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {techCategories.map((t, i) => (
            <article
              key={t.id}
              id={`tech-${t.id}`}
              className={`flex flex-col rounded-[1.6rem] border border-white bg-white/80 p-6 backdrop-blur transition-shadow hover:shadow-[0_30px_60px_-36px_rgba(56,30,140,0.45)] ${
                i === techCategories.length - 1 ? "md:col-span-2 lg:col-span-3" : ""
              }`}
            >
              <p className="font-mono text-[0.7rem] text-violet">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-display text-2xl font-medium text-ink">{t.name}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{t.description}</p>
              <ul
                className={`mt-5 grid gap-2 ${
                  i === techCategories.length - 1 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "grid-cols-2"
                }`}
              >
                {t.items.map((item) => (
                  <li
                    key={item.name}
                    className="group flex min-h-11 items-center gap-2.5 rounded-xl border border-ink/8 bg-white px-3 py-2 text-sm font-medium text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/30 hover:shadow-[0_10px_20px_-12px_rgba(56,30,140,0.45)]"
                  >
                    <span className="transition-transform duration-300 group-hover:scale-110">
                      <TechLogo name={item.name} logo={item.logo} />
                    </span>
                    <span className="truncate">{item.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
