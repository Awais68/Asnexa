import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "xs" | "sm" | "md" | "lg";

const base =
  "group relative inline-flex select-none items-center justify-center gap-2.5 rounded-full font-semibold tracking-[-0.005em] transition-[transform,background-color,color,box-shadow,border-color] duration-300 ease-[var(--ease-out-soft)] disabled:pointer-events-none disabled:opacity-50";

const sizes: Record<Size, string> = {
  // Nav-bar CTA: a long label at 13px, still comfortably readable.
  xs: "min-h-10 gap-1.5 px-3.5 text-[0.8125rem] leading-tight",
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-12 px-6 text-[0.975rem]",
  lg: "min-h-14 px-8 text-base",
};

const variants: Record<Variant, string> = {
  // The accent fill and its glow are both tokens: in light mode the fill is
  // violet with white type, in dark mode light violet with navy type. One
  // solid colour per theme — no ramp. One class, two correct buttons.
  // .border-run: a multi-colour light runs round the edge on hover.
  primary:
    "border-run bg-accent-2 text-on-accent shadow-[var(--shadow-accent)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]",
  secondary:
    "lglass-thin text-text hover:-translate-y-0.5 hover:border-line-strong hover:bg-raise-2",
  ghost: "px-0 text-muted hover:text-text",
};

export interface ButtonProps {
  children: React.ReactNode;
  /** Internal route or in-page anchor. Omit for a real <button>. */
  href?: string;
  variant?: Variant;
  size?: Size;
  /** Leading icon. The trailing arrow is added for you unless `arrow` is false. */
  icon?: LucideIcon;
  arrow?: boolean;
  /** Pointer-following lean. Only runs when decorative motion is on. */
  magnetic?: boolean;
  className?: string;
  type?: "button" | "submit";
  /** Forwarded whether the button renders as a <button>, an <a> or a <Link>. */
  onClick?: () => void;
  /** Set when the destination is outside the site. */
  external?: boolean;
  "aria-label"?: string;
  /**
   * Stable analytics id for the site-wide funnel listener
   * (`src/pf/components/funnel-tracker.tsx`). Purely additive: no markup,
   * styling or behaviour changes.
   */
  "data-cta"?: string;
}

/**
 * The kit's only button. Three variants, one accent. `primary` carries the
 * solid accent fill; everything else stays glass or text so a section never
 * shows two competing calls to action.
 */
export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  icon: Icon,
  arrow = variant !== "ghost" ? variant === "primary" : true,
  magnetic = false,
  className = "",
  type = "button",
  onClick,
  external = false,
  ...rest
}: ButtonProps) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${magnetic ? "magnetic" : ""} ${className}`;

  const inner = (
    <>
      {Icon && <Icon aria-hidden="true" className="size-[1.15em] shrink-0" />}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-1"
          strokeWidth={2.25}
        />
      )}
      {variant === "ghost" && (
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent-2 transition-transform duration-400 ease-[var(--ease-out-soft)] group-hover:scale-x-100"
        />
      )}
    </>
  );

  if (href) {
    const magneticAttr = magnetic ? { "data-magnetic": "0.2" } : {};
    if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a
          href={href}
          className={cls}
          onClick={onClick}
          rel="noopener noreferrer"
          target={href.startsWith("http") ? "_blank" : undefined}
          {...magneticAttr}
          {...rest}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} onClick={onClick} {...magneticAttr} {...rest}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} data-magnetic={magnetic ? "0.2" : undefined} {...rest}>
      {inner}
    </button>
  );
}
