import { SplitText } from "./SplitText";

/**
 * Eyebrow + display heading + intro. The heading id is required: sections are
 * labelled by it, which is what makes the page navigable by landmark.
 */
export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  split = false,
  as = "h2",
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  /** Animate the title in line by line. Pass a string title when using this. */
  split?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const Heading = as;
  // `align` is kept for API compatibility. Section headings now always sit
  // flush left in a wide measure: centred, narrow heading blocks made every
  // page read as a template.
  void align;

  return (
    <div
      data-reveal
      className={`max-w-5xl ${className}`}
      data-split={split ? "" : undefined}
    >
      {eyebrow && (
        <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={`mt-3 font-display text-d2 font-medium text-balance text-text ${as === "h1" ? "text-d1" : ""}`}
      >
        {split && typeof title === "string" ? <SplitText text={title} /> : title}
      </Heading>
      {intro && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-pretty text-muted">{intro}</p>}
    </div>
  );
}
