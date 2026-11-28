import { Icon } from "@/components/ui/Icon";
import type { Industry } from "@/content/types";

/**
 * Original vector "editorial" art for an industry card: gradient field,
 * clipped organic shapes, a clay icon and a sample UI chip. No stock photos.
 */
export function IndustryArt({ industry, compact = false }: { industry: Industry; compact?: boolean }) {
  const { from, to, accent } = industry.palette;
  const clipId = `clip-${industry.slug}${compact ? "-c" : ""}`;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: `linear-gradient(160deg, ${from}, ${to})` }}>
      <svg viewBox="0 0 240 320" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <path d="M0 0 H240 V190 C190 215 140 170 92 196 C55 216 22 206 0 196 Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <circle cx="190" cy="40" r="90" fill="white" opacity="0.35" />
          <circle cx="30" cy="150" r="70" fill={accent} opacity="0.08" />
          <path d="M-10 120 Q 60 80 120 118 T 250 110" stroke={accent} strokeOpacity="0.18" strokeWidth="2" fill="none" />
          <path d="M-10 140 Q 60 100 120 138 T 250 130" stroke={accent} strokeOpacity="0.12" strokeWidth="2" fill="none" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={24 + i * 18} y={160 - i * 14} width="10" height={20 + i * 14} rx="5" fill="white" opacity="0.5" />
          ))}
        </g>
      </svg>
      <span
        className="clay absolute left-1/2 top-[30%] inline-flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[1.6rem]"
        style={{ color: accent }}
      >
        <Icon name={industry.icon} className="size-9" strokeWidth={1.6} />
      </span>
      {!compact && (
        <span className="absolute inset-x-4 top-4 truncate rounded-full bg-white/85 px-3 py-1.5 font-mono text-[0.66rem] text-ink-2 shadow-sm backdrop-blur">
          {industry.sampleChip}
        </span>
      )}
    </div>
  );
}
