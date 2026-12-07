/**
 * JSON for an inline `<script type="application/ld+json">`. Plain
 * JSON.stringify leaves `<` as is, so a string containing `</script>` would
 * end the element early; escaping `<`, `>` and `&` as \u escapes keeps the
 * JSON identical once parsed. U+2028/2029 are escaped for older JS parsers.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
