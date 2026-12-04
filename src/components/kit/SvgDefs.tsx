/**
 * Design-system SVG defs. Render once per page, as high in the tree as
 * possible, before any `.shape-organic` consumer.
 *
 *  #ds-organic      organic hero clip path, paired with /shapes/hero-organic.svg
 *  #ds-blob         softer secondary blob for editorial figures
 *
 * The old #ds-distort displacement filter is gone: it existed only to warp the
 * glass sheen, and the sheen was a gradient.
 */
export const DS_ORGANIC_PATH =
  "M0.52,0.02C0.74,0,0.95,0.12,0.98,0.36C1,0.55,0.9,0.66,0.94,0.82C0.97,0.95,0.82,1,0.64,0.98C0.46,0.96,0.36,0.9,0.2,0.92C0.06,0.93,0,0.8,0.04,0.64C0.08,0.5,0.18,0.46,0.14,0.3C0.1,0.14,0.3,0.04,0.52,0.02Z";

export const DS_BLOB_PATH =
  "M0.5,0C0.78,0,1,0.2,1,0.47C1,0.74,0.83,1,0.54,1C0.26,1,0,0.8,0,0.52C0,0.23,0.22,0,0.5,0Z";

export function SvgDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <defs>
        <clipPath id="ds-organic" clipPathUnits="objectBoundingBox">
          <path d={DS_ORGANIC_PATH} />
        </clipPath>
        <clipPath id="ds-blob" clipPathUnits="objectBoundingBox">
          <path d={DS_BLOB_PATH} />
        </clipPath>
      </defs>
    </svg>
  );
}
