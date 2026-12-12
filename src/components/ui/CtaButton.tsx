import { ArrowRight } from "lucide-react";

/** The site's primary call to action. Styles live in globals.css (.cta). */
export function CtaButton({
  href = "/contact",
  children = "Request a Consultancy Session",
  size = "md",
  tone = "dark",
  className = "",
  onClick,
}: {
  href?: string;
  children?: React.ReactNode;
  size?: "sm" | "md";
  tone?: "dark" | "light";
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`cta ${size === "sm" ? "cta-sm" : ""} ${tone === "light" ? "cta-light" : ""} ${className}`}
    >
      <span>{children}</span>
      <span className="cta-disc" aria-hidden="true">
        <ArrowRight className="size-4" strokeWidth={2.25} />
      </span>
    </a>
  );
}
