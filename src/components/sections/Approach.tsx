import Image from "next/image";
import { processSteps } from "@/content/site";
import { ClipReveal } from "@/components/ClipReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Approach() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <figure className="relative">
            <ClipReveal className="relative aspect-[16/10] overflow-hidden rounded-[2rem] ring-1 ring-line">
              <Image
                src="/images/office-1600.webp"
                alt="A small team reviewing code together on a large monitor in a bright office with a city view"
                fill
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
            </ClipReveal>
            <span
              aria-hidden="true"
              className="lglass-thin absolute -bottom-6 -right-3 hidden rounded-2xl px-4 py-3 font-mono text-xs text-muted sm:block"
            >
              Discover → Prototype → Build → Launch
            </span>
          </figure>

          <div>
            <SectionHeading
              id="about-title"
              eyebrow="About · How we work"
              title="Small, senior teams. Working software early."
              intro="AsNexa Technologies is a product and applied-AI studio. We keep scope tight, show progress in working builds rather than slide decks, and design every AI system with a human in the loop where it counts."
            />
            <ol className="mt-10 space-y-3">
              {processSteps.map((s, i) => (
                <li key={s.id} className="flex gap-4 rounded-2xl border border-line bg-panel p-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-raise font-mono text-sm font-medium text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-text">{s.name}</h3>
                    <p className="mt-0.5 leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
