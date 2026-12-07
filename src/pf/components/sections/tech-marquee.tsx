import { skillsRow1, skillsRow2, type Skill } from "@/pf/data/site";
import { skillIconMap } from "@/pf/lib/skill-icons";

type IconComponent = React.ComponentType<{
  className?: string;
  style?: React.CSSProperties;
}>;

function SkillIcon({ skill }: { skill: Skill }) {
  const Icon = skillIconMap[skill.icon] as IconComponent | undefined;
  if (!Icon) {
    return (
      <span className="text-xs font-semibold" style={{ color: skill.color }}>
        {skill.name.slice(0, 2).toUpperCase()}
      </span>
    );
  }
  return <Icon className="h-5 w-5" style={{ color: skill.color }} />;
}

function SkillCard({ skill, duplicate = false }: { skill: Skill; duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="flex w-[150px] shrink-0 flex-col items-center justify-center gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-5 text-center"
      style={{
        boxShadow: "inset 0 1px 0 var(--color-hairline), var(--shadow-card)",
      }}
    >
      <div
        className="flex h-11 w-11 items-center justify-center rounded-[10px]"
        style={{
          backgroundColor: `color-mix(in srgb, ${skill.color} 18%, transparent)`,
          // inner top highlight + inner bottom depth + outer brand-color glow
          boxShadow: [
            "inset 0 1px 0 var(--color-hairline)",
            "var(--shadow-inset-depth)",
            `0 6px 16px -4px color-mix(in srgb, ${skill.color} 55%, transparent)`,
          ].join(", "),
        }}
      >
        <SkillIcon skill={skill} />
      </div>
      <span className="text-[13px] font-medium leading-tight text-[var(--color-text-muted)]">
        {skill.name}
      </span>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
  durationSeconds,
}: {
  items: Skill[];
  direction: "left" | "right";
  durationSeconds: number;
}) {
  const looped = [...items, ...items];

  return (
    <div
      className="animate-marquee flex w-max gap-8"
      style={{
        // inline style always wins over the class's own animation-duration/
        // direction, so this works regardless of what .animate-marquee
        // already defines in globals.css
        animationDuration: `${durationSeconds}s`,
        animationDirection: direction === "right" ? "reverse" : "normal",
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
  );
}

export function TechMarquee() {
  return (
    <section className="py-20 lg:py-24">
      <div className="marquee-track relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--color-bg)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--color-bg)] to-transparent" />

        {/* Row 1: scrolls left */}
        <MarqueeRow items={skillsRow1} direction="left" durationSeconds={50} />

        {/* Row 2: scrolls right (opposite) */}
        <div className="mt-8">
          <MarqueeRow
            items={skillsRow2}
            direction="right"
            durationSeconds={45}
          />
        </div>
      </div>
    </section>
  );
}
