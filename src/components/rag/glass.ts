import type { CSSProperties } from "react";

/**
 * The liquid-glass blur, as an inline style.
 *
 * `.lglass` declares backdrop-filter in globals.css, but the production CSS
 * pipeline drops the declaration (the served rule has no backdrop-filter at
 * all), so on its own the material is only a translucent fill. Inline styles
 * bypass that pipeline. Pair this with `lglass` on the RAG page's panels that
 * sit over something worth refracting: the hero photo, the colour fields.
 */
export const glassBlur: CSSProperties = {
  backdropFilter: "blur(18px) saturate(160%)",
  WebkitBackdropFilter: "blur(18px) saturate(160%)",
};
