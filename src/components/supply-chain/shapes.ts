/** Class names for supply-chain.css (imported once by the supply-chain page). */
export const s = {
  crate: "sc-crate",
  crateInner: "sc-crate-inner",
  blob: "sc-blob",
  circle: "sc-circle",
  cut: "sc-cut",
  cutEdge: "sc-cut-edge",
  funnelL: "sc-funnel-l",
  funnelR: "sc-funnel-r",
  tag: "sc-tag",
  notch: "sc-notch",
  seam: "sc-seam",
  conveyor: "sc-conveyor",
} as const;

/**
 * The organic "network" blob in objectBoundingBox units (0 to 1). The same
 * outline is in public/industries/supply-chain/network-blob.svg, which
 * shape-outside reads, so the wrap and the visible shape always agree.
 */
export const BLOB_PATH =
  "M0.5,0.03 C0.7,0.01 0.9,0.1 0.96,0.3 C1,0.45 0.92,0.56 0.95,0.7 C0.98,0.86 0.84,0.98 0.64,0.97 C0.5,0.96 0.42,0.9 0.3,0.93 C0.14,0.96 0.02,0.84 0.04,0.66 C0.06,0.52 0.16,0.46 0.12,0.32 C0.08,0.16 0.26,0.05 0.5,0.03 Z";

/** The rectangle minus the blob: drawn with evenodd, it paints everything but the blob. */
export const BLOB_INVERT_PATH = `M0,0 H1 V1 H0 Z ${BLOB_PATH}`;
