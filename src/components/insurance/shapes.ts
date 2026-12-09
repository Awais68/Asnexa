/** Class names for insurance.css (imported once by the insurance page). */
export const s = {
  shield: "in-shield",
  shieldInner: "in-shield-inner",
  circle: "in-circle",
  invertFrame: "in-invert-frame",
  invertEdge: "in-invert-edge",
  wingL: "in-wing-l",
  wingR: "in-wing-r",
  cover: "in-cover",
  coverInner: "in-cover-inner",
  arch: "in-arch",
  notch: "in-notch",
  facet: "in-facet",
  seamTop: "in-seam-top",
  scan: "in-scan",
} as const;

/**
 * The final CTA's organic "cover" outline in objectBoundingBox units (0 to 1).
 * The same path is in public/industries/insurance/cover-blob.svg, which
 * shape-outside reads, so the text wrap and the visible clip always agree.
 */
export const COVER_PATH =
  "M0.5,0.02 C0.66,0.02 0.86,0.08 0.95,0.18 C1,0.34 0.97,0.52 0.9,0.66 C0.82,0.82 0.66,0.94 0.5,0.99 C0.33,0.93 0.17,0.81 0.09,0.65 C0.02,0.5 0,0.33 0.05,0.18 C0.15,0.07 0.34,0.02 0.5,0.02 Z";

/** The same outline cut out of the unit square (even-odd): the inverted shape. */
export const COVER_INVERTED = `M0,0 H1 V1 H0 Z ${COVER_PATH}`;
