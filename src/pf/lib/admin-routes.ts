/**
 * Backend endpoints the admin UI may reach through /api/admin/[...path].
 * Anything not listed is refused, so the proxy never becomes a general
 * authenticated tunnel to the API. `:p` matches one id or slug segment
 * (never "." or ".."); the backend validates its value.
 */
const PARAM = /^[A-Za-z0-9_-]+$/;

const ROUTES: Record<string, string[]> = {
  GET: [
    "blog/all",
    "messages",
    "leads",
    "leads/stats",
    "leads/export",
    "leads/:p/related",
  ],
  POST: ["projects", "blog", "skills", "experience", "leads"],
  PUT: [
    "projects/:p",
    "blog/:p",
    "services/:p",
    "messages/:p/read",
    "skills/:p",
    "experience/:p",
  ],
  PATCH: ["leads/:p"],
  DELETE: [
    "projects/:p",
    "blog/:p",
    "messages/:p",
    "skills/:p",
    "experience/:p",
    "leads/:p",
  ],
};

export function isAllowedAdminCall(method: string, segments: string[]) {
  return (ROUTES[method] ?? []).some((route) => {
    const parts = route.split("/");
    return (
      parts.length === segments.length &&
      parts.every((part, i) =>
        part === ":p" ? PARAM.test(segments[i]) : part === segments[i]
      )
    );
  });
}
