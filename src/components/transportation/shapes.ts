/** Class names for transportation.css (imported once by the transportation page). */
export const s = {
  blob: "tr-blob",
  blobInner: "tr-blob-inner",
  chevron: "tr-chevron",
  circle: "tr-circle",
  invertEdge: "tr-invert-edge",
  invertFrame: "tr-invert-frame",
  laneFrame: "tr-lane-frame",
  notch: "tr-notch",
  road: "tr-road",
  seamTop: "tr-seam-top",
  ticket: "tr-ticket",
} as const;

/**
 * The hero blob outline in objectBoundingBox units (0 to 1). The same path is
 * in public/industries/transportation/route-blob.svg, which shape-outside
 * reads, so the text wrap and the visible clip always agree.
 */
export const BLOB_PATH =
  "M0.62,0.02 C0.84,0.04 0.99,0.2 0.98,0.44 C0.97,0.62 1,0.8 0.86,0.92 C0.72,1.02 0.5,0.97 0.36,0.95 C0.2,0.93 0.06,0.86 0.08,0.68 C0.1,0.55 0.22,0.5 0.2,0.38 C0.18,0.24 0.1,0.14 0.22,0.07 C0.34,0 0.48,0.01 0.62,0.02 Z";
