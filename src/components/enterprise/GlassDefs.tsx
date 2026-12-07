/** Shared SVG defs: liquid-glass displacement filter and the hero's organic clip path. */
export const ORGANIC_PATH =
  "M0.52,0.02C0.74,0,0.95,0.12,0.98,0.36C1,0.55,0.9,0.66,0.94,0.82C0.97,0.95,0.82,1,0.64,0.98C0.46,0.96,0.36,0.9,0.2,0.92C0.06,0.93,0,0.8,0.04,0.64C0.08,0.5,0.18,0.46,0.14,0.3C0.1,0.14,0.3,0.04,0.52,0.02Z";

export function GlassDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <defs>
        <filter id="lg-distort" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.014" numOctaves="2" seed="4" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="26" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <clipPath id="hero-organic" clipPathUnits="objectBoundingBox">
          <path d={ORGANIC_PATH} />
        </clipPath>
      </defs>
    </svg>
  );
}
