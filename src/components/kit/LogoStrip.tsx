import { TechLogo } from "@/components/ui/TechLogo";
import type { LogoItem } from "@/content/ds/kit-types";

/**
 * Integration / stack logos. Marks come from simple-icons (CC0) rendered
 * server-side as inline SVG, so there are no image requests and nothing can
 * 404 into a broken placeholder: a brand simple-icons does not ship falls back
 * to a legible monogram.
 *
 * Wording stays factual — these are platforms we build against, not customers
 * or endorsements.
 */
export function LogoStrip({
  items,
  label,
  columns = 6,
}: {
  items: LogoItem[];
  label: string;
  columns?: 4 | 5 | 6;
}) {
  const cols = { 4: "grid-cols-2 sm:grid-cols-4", 5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5", 6: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" } as const;

  return (
    <ul data-stagger aria-label={label} className={`grid gap-3 ${cols[columns]}`}>
      {items.map((item) => (
        <li
          key={item.name}
          data-stagger-item
          className="lglass-thin flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl px-3 py-4 text-center transition-colors duration-300 hover:bg-raise-2"
        >
          <span // brightness-0 flattens each brand mark to a single ink colour so the
            // strip reads as one row; the invert that lifts it to white is the
            // dark theme's job only.
            className="grid size-7 place-items-center [&_svg]:size-6 [&_svg]:brightness-0 dark:[&_svg]:invert">
            <TechLogo name={item.name} logo={item.logo} className="size-6" />
          </span>
          <span className="text-xs font-medium text-muted">{item.name}</span>
        </li>
      ))}
    </ul>
  );
}
