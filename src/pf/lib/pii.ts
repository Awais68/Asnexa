// ─────────────────────────────────────────────────────────────
// Redacts personal data from free text before it is written to chat_logs.
//
// Visitors paste emails and phone numbers into the assistant; the logs exist
// to find knowledge gaps, not to keep contact details (leads go through
// capture_lead instead). Patterns are deliberately broad: a redacted year
// range costs nothing, a stored phone number does.
// ─────────────────────────────────────────────────────────────

const PATTERNS: [label: string, re: RegExp][] = [
  ["EMAIL", /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g],
  // Before PHONE/CARD: http(s) URLs can carry tokens or emails in the query.
  ["URL_QUERY", /(https?:\/\/[^\s?#]+)\?[^\s#]+/g],
  ["IBAN", /\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){3,7}(?:[ ]?[A-Z0-9]{1,4})?\b/g],
  // Pakistani CNIC: 12345-1234567-1.
  ["CNIC", /\b\d{5}-\d{7}-\d\b/g],
  // 13–19 digits with optional space/dash groups that pass Luhn: card numbers.
  ["CARD", /\b(?:\d[ -]?){12,18}\d\b/g],
  ["IP", /\b(?:\d{1,3}\.){3}\d{1,3}\b/g],
  // 7+ digits with optional +country code, spaces, dashes, dots, parens.
  ["PHONE", /(?:\+|\b00)?\(?\d[\d\s().-]{5,}\d\b/g],
];

function luhn(digits: string) {
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i]);
    if (i % 2) d = d * 2 > 9 ? d * 2 - 9 : d * 2;
    sum += d;
  }
  return sum % 10 === 0;
}

export function redactPii(text: string): string {
  let out = text;
  for (const [label, re] of PATTERNS) {
    out = out.replace(re, (match, ...groups) => {
      if (label === "URL_QUERY") return `${groups[0]}?[REDACTED]`;
      if (label === "CARD" && !luhn(match.replace(/\D/g, ""))) return match;
      // Short digit runs (years, prices, "12+ projects") are not phone numbers.
      if (label === "PHONE" && match.replace(/\D/g, "").length < 7) return match;
      return `[${label}]`;
    });
  }
  return out;
}
