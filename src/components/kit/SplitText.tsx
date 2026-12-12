/**
 * Server-rendered line split. Each line is a masked row, so GSAP can slide the
 * inner span up from below without measuring or re-wrapping text at runtime.
 * Pass explicit lines for a hero; a plain string is split on newlines.
 *
 * The full text is present in the HTML either way, so it is readable and
 * indexable with JavaScript disabled.
 */
export function SplitText({
  text,
  lines,
  className = "",
}: {
  text?: string;
  lines?: React.ReactNode[];
  className?: string;
}) {
  const rows = lines ?? (text ?? "").split("\n");
  return (
    <span className={className}>
      {rows.map((row, i) => (
        <span key={i} className="split-line">
          <span>{row}{i < rows.length - 1 ? " " : ""}</span>
        </span>
      ))}
    </span>
  );
}
