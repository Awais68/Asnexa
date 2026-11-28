import { ProjectBrief } from "@/components/ProjectBrief";

export function StartProject() {
  return (
    <section id="start" aria-labelledby="start-title" className="relative isolate overflow-hidden py-20 sm:py-28">
      <div className="line-grid absolute inset-0 -z-10 bg-lav" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-[0_40px_100px_-40px_rgba(56,30,140,0.35)] backdrop-blur-sm sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:p-14">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-violet">Start a project</p>
            <h2
              id="start-title"
              className="mt-3 font-display text-[2.2rem] font-medium leading-[1.04] tracking-[-0.02em] text-ink sm:text-5xl"
            >
              Tell us what you want to build.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">
              Answer a few questions and we&apos;ll turn them into a short, structured brief: the same one we use to kick
              off discovery.
            </p>
            <ul className="mt-8 space-y-3 text-ink-2">
              {["Takes about two minutes", "No account or personal details needed", "You decide when to share it"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="size-2 rounded-full bg-violet" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <ProjectBrief />
            <noscript>
              <p className="mt-4 rounded-xl bg-lav p-3 text-sm text-ink-2">
                The brief builder needs JavaScript. Everything else on this page works without it.
              </p>
            </noscript>
          </div>
        </div>
      </div>
    </section>
  );
}
