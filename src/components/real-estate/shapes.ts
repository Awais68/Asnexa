/** Class names for real-estate.css (imported once by the real estate page). */
export const s = {
  blob: "re-blob",
  blobInner: "re-blob-inner",
  circle: "re-circle",
  house: "re-house",
  invertFrame: "re-invert-frame",
  invertEdge: "re-invert-edge",
  gable: "re-gable",
  notch: "re-notch",
  plot: "re-plot",
  seamTop: "re-seam-top",
  survey: "re-survey",
} as const;

/** The copper accent the page uses beside the site's own accent colours. */
export const COPPER = "#ff9e7a";

/**
 * The hero blob outline in objectBoundingBox units (0 to 1). The same path is
 * in public/industries/real-estate/estate-blob.svg, which shape-outside reads,
 * so the text wrap and the visible clip always agree.
 */
export const BLOB_PATH =
  "M0.5,0.03 C0.7,0.02 0.9,0.12 0.96,0.32 C1.01,0.5 0.93,0.62 0.95,0.78 C0.97,0.93 0.8,1 0.6,0.97 C0.44,0.95 0.32,0.99 0.18,0.92 C0.04,0.85 0.03,0.68 0.09,0.54 C0.14,0.42 0.06,0.3 0.14,0.17 C0.22,0.05 0.34,0.04 0.5,0.03 Z";

/** The house outline cut out of the mid-page CTA frame (percent of the box). */
export const HOUSE_POINTS = "4,34 34,8 64,34 64,92 4,92";
