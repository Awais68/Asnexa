/**
 * Infinite marquee. The list is duplicated once and translated -50%, so the
 * loop is seamless; the copy is hidden from assistive tech. Pauses on hover
 * and never animates unless decorative motion is on.
 */
export function Marquee({
  items,
  label,
  speed = "normal",
  reverse = false,
  className = "",
  render,
}: {
  items: string[];
  /** Accessible name for the list. */
  label: string;
  speed?: "slow" | "normal" | "fast";
  reverse?: boolean;
  className?: string;
  render?: (item: string) => React.ReactNode;
}) {
  const duration = { slow: "58s", normal: "38s", fast: "24s" }[speed];

  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <ul
        className="marquee__track gap-14 pr-14"
        aria-label={label}
        style={{ animationDuration: duration, animationDirection: reverse ? "reverse" : undefined }}
      >
        {[...items, ...items].map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= items.length || undefined}
            className="flex items-center whitespace-nowrap font-display text-xl font-medium text-cream-2"
          >
            {render ? render(item) : item}
          </li>
        ))}
      </ul>
    </div>
  );
}
