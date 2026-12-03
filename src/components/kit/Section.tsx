/**
 * Vertical rhythm wrapper. Every page section goes through it so the 9–12
 * section pages keep one spacing scale, and each section is a labelled
 * landmark for screen readers.
 */
export function Section({
  id,
  labelledBy,
  children,
  tone = "base",
  tight = false,
  className = "",
  bleed = false,
}: {
  id?: string;
  /** id of the heading inside. Pass `label` instead when there is no heading. */
  labelledBy?: string;
  label?: string;
  children: React.ReactNode;
  /** base = navy, raised = navy-2, deep = navy-3 */
  tone?: "base" | "raised" | "deep";
  tight?: boolean;
  className?: string;
  /** Skip the inner shell when the section manages its own full-bleed layout. */
  bleed?: boolean;
}) {
  const tones = {
    base: "",
    raised: "bg-navy-2",
    deep: "bg-navy-3",
  } as const;

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${tight ? "section-tight" : "section"} ${tones[tone]} ${className}`}
    >
      {bleed ? children : <div className="shell">{children}</div>}
    </section>
  );
}
