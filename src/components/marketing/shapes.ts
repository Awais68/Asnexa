/** One organic outline, used three ways so they always match (technique 5):
    the external SVG file for shape-outside (public/industries/marketing/blob.svg),
    the inline clipPath and its inverted (evenodd) twin. Coordinates are 0-100. */
export const BLOB_PATH = "M52,2 C74,0 95,15 98,39 C100,61 91,84 69,94 C48,103 22,97 10,79 C-2,61 1,35 15,19 C26,7 39,3 52,2 Z";
export const BLOB_INVERTED = `M0,0 H100 V100 H0 Z ${BLOB_PATH}`;

/** Class names for marketing.css (imported once by the marketing page). */
export const m = {
  circle: "mkt-circle",
  blob: "mkt-blob",
  blobBand: "mkt-blob-band",
  hex: "mkt-hex",
  notch: "mkt-notch",
  bubbleFrame: "mkt-bubble-frame",
  bubbleEdge: "mkt-bubble-edge",
  inside: "mkt-inside",
  insideLeft: "mkt-inside-left",
  insideRight: "mkt-inside-right",
  wave: "mkt-wave",
  tag: "mkt-tag",
} as const;
