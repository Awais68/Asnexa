/** Class names for healthcare.css (imported once by the healthcare page). */
export const s = {
  arch: "hc-arch",
  blob: "hc-blob",
  blobInner: "hc-blob-inner",
  circle: "hc-circle",
  cross: "hc-cross",
  crossWindow: "hc-cross-window",
  ecg: "hc-ecg",
  invertEdge: "hc-invert-edge",
  invertFrame: "hc-invert-frame",
  pill: "hc-pill",
  seamTop: "hc-seam-top",
  squeeze: "hc-squeeze",
  squeezeL: "hc-squeeze-l",
  squeezeR: "hc-squeeze-r",
  tag: "hc-tag",
} as const;

/** Healthcare signature colours (the page's own, beside the site accents). */
export const MINT = "#4fe3c1";
export const ROSE = "#ff6b8b";
export const NIGHT = "#050b18";

/**
 * The hero cell outline in objectBoundingBox units (0 to 1). The same path is
 * in public/industries/healthcare/cell-blob.svg, which shape-outside reads, so
 * the text wrap and the visible clip always agree.
 */
export const CELL_PATH =
  "M0.5,0.03 C0.7,0.01 0.9,0.12 0.96,0.32 C1.01,0.48 0.93,0.58 0.95,0.72 C0.97,0.88 0.82,0.99 0.62,0.97 C0.48,0.96 0.4,0.9 0.27,0.93 C0.12,0.96 0.02,0.84 0.04,0.66 C0.05,0.54 0.13,0.47 0.1,0.35 C0.07,0.2 0.16,0.08 0.3,0.05 C0.37,0.03 0.43,0.04 0.5,0.03 Z";

/** One ECG beat across a 0–100 × 0–40 box, repeated to draw a trace. */
export const ECG_BEAT = "h14 l3,-4 l3,4 h4 l2,3 l4,-25 l4,32 l3,-10 h6 l4,-5 l4,5 h49";
