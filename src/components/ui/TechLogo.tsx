import * as icons from "simple-icons";

type SimpleIcon = { title: string; hex: string; path: string };
const lookup = icons as unknown as Record<string, SimpleIcon | undefined>;

/** Brands whose own colour is too dark to read on a dark hover state. */
const darkHex = (hex: string) => {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
};

/**
 * Server-rendered brand mark from simple-icons (CC0). Falls back to a
 * monogram for brands simple-icons doesn't ship.
 */
export function TechLogo({ name, logo, className = "size-5" }: { name: string; logo?: string; className?: string }) {
  const icon = logo ? lookup[logo] : undefined;
  if (!icon) {
    return (
      <span
        aria-hidden="true"
        className={`${className} inline-flex shrink-0 items-center justify-center rounded-md bg-text font-mono text-[0.55rem] font-semibold text-bg`}
      >
        {name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
      </span>
    );
  }
  // The strip flattens marks to one ink colour anyway (see LogoStrip), so a
  // too-dark brand hex only matters on the pages that render a mark raw.
  const color = darkHex(icon.hex) ? "currentColor" : `#${icon.hex}`;
  return (
    <svg role="img" aria-hidden="true" viewBox="0 0 24 24" className={`${className} shrink-0`} fill={color}>
      <path d={icon.path} />
    </svg>
  );
}
