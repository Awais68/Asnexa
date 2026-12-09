import { cn } from "@/pf/lib/utils";

type ContainerSize = "sm" | "md" | "lg" | "xl" | "2xl" | "full";

const sizeMap: Record<ContainerSize, string> = {
  sm: "max-w-4xl",
  md: "max-w-6xl",
  lg: "max-w-[1400px]",
  xl: "max-w-[1560px]",
  "2xl": "max-w-[1720px]",
  full: "max-w-full",
};

const paddingMap: Record<ContainerSize, string> = {
  sm: "px-6 sm:px-8",
  md: "px-6 sm:px-8 lg:px-10",
  lg: "px-6 sm:px-8 lg:px-12",
  xl: "px-6 sm:px-8 lg:px-12",
  "2xl": "px-6 sm:px-8 lg:px-20 xl:px-24",
  full: "px-6 sm:px-8",
};

/**
 * The layout tags a Container is ever rendered as. A wider `React.ElementType`
 * collapses the intersected `children` prop to `never`, so keep this explicit.
 */
type PolymorphicTag =
  | "div"
  | "section"
  | "main"
  | "article"
  | "aside"
  | "header"
  | "footer"
  | "nav";

export function Container({
  children,
  size = "xl",
  className,
  as: Component = "div",
  ...props
}: React.ComponentPropsWithoutRef<"div"> & {
  size?: ContainerSize;
  as?: PolymorphicTag;
}) {
  return (
    <Component
      className={cn(
        "mx-auto w-full",
        sizeMap[size],
        paddingMap[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}