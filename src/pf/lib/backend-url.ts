/**
 * Base URL of the Express API (including the `/api` prefix, no trailing
 * slash). Shared by the browser client and the server-side admin proxy.
 */
export function resolveApiUrl(): string {
  const configured = (process.env.NEXT_PUBLIC_API_URL ?? "")
    .trim()
    .replace(/\/+$/, "");
  if (configured && !configured.includes("localhost")) {
    return configured;
  }
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:5000/api";
  }
  return "https://portfolio-9a4g.onrender.com/api";
}
