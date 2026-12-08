import { useMemo } from "react";
import { Reveal } from "@/pf/components/reveal";
import { GradientText } from "@/pf/components/gradient-text";
import { cn } from "@/pf/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  gradientWord,
  description,
  align = "left",
  className,
  fullGradient,
}: {
  eyebrow?: string;
  title: string;
  /** If set and present in `title`, that word gets the animated gradient treatment. */
  gradientWord?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  fullGradient?: boolean;
}) {
  const { parts, last } = useMemo(() => {
    const w = title.trim().split(/\s+/);
    return w.length > 1
      ? { parts: w.slice(0, -1).join(" "), last: w[w.length - 1] }
      : { parts: "", last: null };
  }, [title]);

  return (
    <div className={cn("max-w-5xl", className)} data-align={align}>
      {eyebrow && (
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="break-words font-display text-3xl font-semibold tracking-[-0.015em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
          {fullGradient ? (
            <GradientText>{title}</GradientText>
          ) : gradientWord && title.includes(gradientWord) ? (
            <>
              {title.split(gradientWord)[0]}
              <GradientText>{gradientWord}</GradientText>
              {title.split(gradientWord).slice(1).join(gradientWord)}
            </>
          ) : last ? (
            <>
              {parts} <GradientText>{last}</GradientText>
            </>
          ) : (
            <GradientText>{title}</GradientText>
          )}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-3xl text-lg text-[var(--color-text-muted)] leading-relaxed">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
