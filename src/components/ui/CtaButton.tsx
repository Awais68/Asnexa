import { ArrowRight } from "lucide-react";

/** The site's primary call to action. Styles live in globals.css (.cta). */
export function CtaButton({
  href = "#start",
  children = "Request a Consultancy Session",
  size = "md",
  tone = "dark",
  className = "",
  onClick,
  /** Stable funnel id for the site-wide click listener; no visual effect. */
  dataCta,
}: {
  href?: string;
  children?: React.ReactNode;
  size?: "sm" | "md";
  tone?: "dark" | "light";
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  dataCta?: string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      data-cta={dataCta}
      className={`cta ${size === "sm" ? "cta-sm" : ""} ${tone === "light" ? "cta-light" : ""} ${className}`}
    >
      <span>{children}</span>
      <span className="cta-disc" aria-hidden="true">
        <ArrowRight className="size-4" strokeWidth={2.25} />
      </span>
    </a>
  );
}
