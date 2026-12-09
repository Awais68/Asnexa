/** Class names for retail.css (imported once by the retail page). */
export const s = {
  blob: "rt-blob",
  blobInner: "rt-blob-inner",
  circle: "rt-circle",
  tag: "rt-tag",
  invertFrame: "rt-invert-frame",
  invertEdge: "rt-invert-edge",
  arrowFrame: "rt-arrow-frame",
  arrowFrameFlip: "rt-arrow-frame-flip",
  notch: "rt-notch",
  ticket: "rt-ticket",
  zigzag: "rt-zigzag",
  scan: "rt-scan",
} as const;

/** Rose accent used across the retail page (decorative only, never body text). */
export const ROSE = "#ff7aa2";

/**
 * The hero blob outline in objectBoundingBox units (0 to 1). The same path is
 * in public/industries/retail/basket-blob.svg, which shape-outside reads, so
 * the text wrap and the visible clip always agree.
 */
export const BLOB_PATH =
  "M0.5,0.03 C0.7,0.01 0.9,0.1 0.95,0.3 C1,0.48 0.9,0.58 0.94,0.74 C0.98,0.9 0.82,0.99 0.62,0.97 C0.46,0.95 0.36,0.99 0.2,0.95 C0.04,0.9 0.02,0.74 0.08,0.6 C0.13,0.48 0.04,0.38 0.08,0.24 C0.13,0.08 0.32,0.05 0.5,0.03 Z";
