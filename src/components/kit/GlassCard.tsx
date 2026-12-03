/**
 * The kit's primary surface. One material, four intensities:
 *
 *  glass   the full liquid-glass panel (blur 20px / saturate 160%, 1px
 *          semi-transparent border, inner specular highlight)
 *  thin    hairline variant for list rows and dense grids
 *  solid   opaque raised panel, for long reading passages over busy artwork
 *  bare    geometry and padding only, no material
 *
 * `interactive` adds the pointer-tracked specular hotspot and the
 * feDisplacementMap refraction that fades in on hover.
 */
export function GlassCard({
  children,
  as: Tag = "div",
  material = "glass",
  interactive = false,
  lift = false,
  padding = "md",
  radius = "md",
  className = "",
  id,
  ...rest
}: {
  children: React.ReactNode;
  as?: "div" | "li" | "article" | "section" | "figure" | "aside";
  material?: "glass" | "thin" | "solid" | "bare";
  interactive?: boolean;
  /** Rise slightly on hover. Pair with `interactive` on clickable cards. */
  lift?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  radius?: "sm" | "md" | "lg" | "full";
  className?: string;
  id?: string;
} & React.HTMLAttributes<HTMLElement>) {
  const materials = {
    glass: "lglass",
    thin: "lglass-thin",
    solid: "border border-white/10 bg-navy-3",
    bare: "",
  } as const;

  const paddings = { none: "", sm: "p-5", md: "p-7", lg: "p-8 sm:p-10" } as const;
  const radii = {
    sm: "rounded-2xl",
    md: "rounded-glass",
    lg: "rounded-glass-lg",
    full: "rounded-full",
  } as const;

  return (
    <Tag
      id={id}
      data-glass={interactive ? "" : undefined}
      className={[
        "relative isolate",
        materials[material],
        paddings[padding],
        radii[radius],
        interactive ? "glass-distort" : "",
        lift ? "transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </Tag>
  );
}
