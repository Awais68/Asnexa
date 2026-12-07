import type { Skill } from "@/pf/data/site";
import { skillsRow1, skillsRow2 } from "@/pf/data/site";
import { SKILLS_SPRITE_URL } from "@/pf/generated/skills-sprite";

// Icons come from public/skills-sprite.<hash>.svg (scripts/generate-skills-sprite.mts)
// instead of react-icons components: inlining every path, twice per icon for
// the loop, put ~130 KB gzipped into the home HTML and RSC payload.
function SkillIcon({
  skill,
  className,
}: {
  skill: Skill;
  className?: string;
}) {
  return (
    <svg aria-hidden="true" className={className} style={{ color: skill.color }}>
      <use href={`${SKILLS_SPRITE_URL}#${skill.icon}`} />
    </svg>
  );
}

function SingleSkill({ skill }: { skill: Skill }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="skill-tile-icon flex items-center justify-center rounded-[12px]"
        style={{ width: "56px", height: "56px" }}
      >
        <SkillIcon skill={skill} className="h-8 w-8" />
      </div>
      <span className="text-center text-[12px] font-medium leading-tight text-[var(--color-text)]">
        {skill.name}
      </span>
    </div>
  );
}

function SkillCard({ skill, duplicate = false }: { skill: Skill; duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="skill-tile flex w-[120px] shrink-0 flex-col items-center justify-center gap-4 rounded-2xl border p-4"
      style={{ height: "130px" }}
    >
      <SingleSkill skill={skill} />
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
  duration,
}: {
  items: Skill[];
  direction: "left" | "right";
  duration: string;
}) {
  const looped = [...items, ...items];
  const animClass = direction === "left" ? "skills-marquee-left" : "skills-marquee-right";

  return (
    <div className="skills-row relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-24"
        style={{
          left: 0,
          background: "linear-gradient(to right, var(--color-band), transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 z-10 w-24"
        style={{
          right: 0,
          background: "linear-gradient(to left, var(--color-band), transparent)",
        }}
      />
      <div
        className={`flex w-max gap-4 ${animClass}`}
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          animationDuration: duration,
        }}
      >
        {looped.map((skill, i) => (
          <SkillCard
            key={`${skill.name}-${i}`}
            skill={skill}
            // Second copy only exists for the seamless loop.
            duplicate={i >= items.length}
          />
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section
      className="relative overflow-hidden py-20 lg:py-24"
      style={{ backgroundColor: "var(--color-band)" }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 50% 0%, color-mix(in srgb, var(--color-accent) 12%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="mb-6 flex flex-col items-center gap-4">
          <p
            className="font-mono text-[13px] font-semibold uppercase tracking-wide text-[var(--color-accent)]"
          >
            Expertise
          </p>
          <h2 className="font-display text-center text-3xl font-semibold tracking-tight sm:text-4xl">
            <span className="text-[var(--color-text)]">Skills &amp; </span>
            <span className="text-[var(--color-accent)]">Technologies</span>
          </h2>
          <p
            className="mx-auto max-w-2xl text-center leading-relaxed text-[var(--color-text-muted)]"
          >
            The toolkit behind the projects on this site: frontend, backend,
            AI agents, and content infrastructure.
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-10 flex flex-col gap-[10px]">
        <MarqueeRow items={skillsRow1} direction="left" duration="48s" />
        <MarqueeRow items={skillsRow2} direction="right" duration="40s" />
      </div>
    </section>
  );
}
