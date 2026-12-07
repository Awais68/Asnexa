import type { Lead } from "@/pf/lib/leads-api";

/**
 * Colour-coded pipeline stages.
 *
 * The stages are ordered, so the colours are too: cool at the top of the
 * funnel, warming through the middle, resolving to green or red. Reading down
 * the column should show where the pipeline is stuck without reading a word.
 *
 * Kept out of the component files so they can share it without breaking fast
 * refresh, which only works when a module exports components alone.
 */
export type StageStyle = { chip: string; dot: string };

export const STAGE_STYLES: Record<Lead["progress"], StageStyle> = {
  New: {
    chip: "bg-[hsl(232_62%_60%_/_0.14)] text-[hsl(232_82%_80%)] [.light_&]:text-[hsl(232_58%_44%)] ring-[hsl(232_62%_60%_/_0.35)]",
    dot: "bg-[hsl(232_62%_60%)]",
  },
  Contacted: {
    chip: "bg-[hsl(174_72%_45%_/_0.14)] text-[hsl(174_72%_70%)] [.light_&]:text-[hsl(174_78%_28%)] ring-[hsl(174_72%_45%_/_0.35)]",
    dot: "bg-[hsl(174_72%_45%)]",
  },
  "In Discussion": {
    chip: "bg-[hsl(38_92%_52%_/_0.16)] text-[hsl(38_92%_70%)] [.light_&]:text-[hsl(30_86%_36%)] ring-[hsl(38_92%_52%_/_0.35)]",
    dot: "bg-[hsl(38_92%_52%)]",
  },
  "Proposal Sent": {
    chip: "bg-[hsl(262_66%_60%_/_0.14)] text-[hsl(262_80%_80%)] [.light_&]:text-[hsl(262_58%_46%)] ring-[hsl(262_66%_60%_/_0.35)]",
    dot: "bg-[hsl(262_66%_60%)]",
  },
  Won: {
    chip: "bg-[hsl(152_62%_42%_/_0.16)] text-[hsl(152_62%_66%)] [.light_&]:text-[hsl(152_70%_26%)] ring-[hsl(152_62%_42%_/_0.35)]",
    dot: "bg-[hsl(152_62%_42%)]",
  },
  Lost: {
    chip: "bg-[hsl(2_72%_56%_/_0.13)] text-[hsl(2_84%_74%)] [.light_&]:text-[hsl(2_66%_44%)] ring-[hsl(2_72%_56%_/_0.32)]",
    dot: "bg-[hsl(2_72%_56%)]",
  },
};

export const FALLBACK_STAGE_STYLE: StageStyle = STAGE_STYLES.New;

/** Style for any stage string, falling back for values from an older build. */
export function stageStyle(stage?: string): StageStyle {
  return STAGE_STYLES[stage as Lead["progress"]] || FALLBACK_STAGE_STYLE;
}
