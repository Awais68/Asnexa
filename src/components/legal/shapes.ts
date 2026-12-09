/** Class names for legal.css (imported once by the legal page). */
export const s = {
  seal: "lg-seal",
  sealInner: "lg-seal-inner",
  circle: "lg-circle",
  hex: "lg-hex",
  invertFrame: "lg-invert-frame",
  invertEdge: "lg-invert-edge",
  pillarL: "lg-pillar-l",
  pillarR: "lg-pillar-r",
  folio: "lg-folio",
  tab: "lg-tab",
  seamTop: "lg-seam-top",
  rule: "lg-rule",
} as const;

/**
 * The hero seal outline in objectBoundingBox units (0 to 1). The same path is
 * in public/industries/legal/seal-blob.svg, which shape-outside reads, so the
 * text wrap and the visible clip always agree.
 */
export const SEAL_PATH =
  "M0.5,0.02 C0.62,0.02 0.66,0.08 0.76,0.1 C0.88,0.13 0.95,0.22 0.95,0.34 C0.95,0.44 1,0.5 0.99,0.6 C0.98,0.72 0.9,0.78 0.86,0.86 C0.8,0.96 0.68,0.98 0.56,0.97 C0.46,0.96 0.4,1 0.3,0.97 C0.18,0.93 0.12,0.84 0.08,0.74 C0.04,0.64 0.01,0.58 0.03,0.46 C0.05,0.34 0.1,0.28 0.14,0.2 C0.2,0.08 0.36,0.02 0.5,0.02 Z";

/** Brass, the page's second accent beside the site cyan. */
export const BRASS = "#d9b26a";
