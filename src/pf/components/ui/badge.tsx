import * as React from "react";
import { cn } from "@/pf/lib/utils";

function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: "default" | "accent" | "outline" }) {
  const styles = {
    default: "bg-[var(--color-surface)] text-[var(--color-text-muted)] border border-[var(--color-border)]",
    accent: "bg-[var(--color-accent-soft)] text-[var(--color-accent)] border border-[var(--color-accent)]/30",
    outline: "border border-[var(--color-border)] text-[var(--color-text-muted)]",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-wider",
        styles,
        className
      )}
      {...props}
    />
  );
}

export { Badge };
