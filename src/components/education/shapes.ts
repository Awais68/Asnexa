/** Class names for education.css (imported once by the education page). */
export const s = {
  arch: "ed-arch",
  blob: "ed-blob",
  blobInner: "ed-blob-inner",
  chalk: "ed-chalk",
  circle: "ed-circle",
  fold: "ed-fold",
  invertEdge: "ed-invert-edge",
  invertFrame: "ed-invert-frame",
  pageL: "ed-page-l",
  pageR: "ed-page-r",
  ruled: "ed-ruled",
  seamV: "ed-seam-v",
  tab: "ed-tab",
} as const;

/**
 * The final CTA blob outline in objectBoundingBox units (0 to 1). The same
 * path is in public/industries/education/learn-blob.svg, which shape-outside
 * reads, so the text wrap and the visible clip always agree.
 */
export const BLOB_PATH =
  "M0.5,0.03 C0.7,0.01 0.9,0.1 0.96,0.3 C1.01,0.47 0.92,0.58 0.95,0.72 C0.98,0.88 0.84,0.99 0.64,0.97 C0.5,0.96 0.4,1 0.26,0.95 C0.08,0.89 0.01,0.74 0.05,0.58 C0.08,0.46 0.02,0.36 0.08,0.24 C0.16,0.08 0.32,0.05 0.5,0.03 Z";
