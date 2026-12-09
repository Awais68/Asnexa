import axios from "axios";
import { adminApi, errorMessage } from "@/pf/lib/api";

/**
 * Client for the backend's /api/leads routes, used by the admin Lead
 * Management page (src/components/admin/leads). Every call rejects with a
 * plain Error carrying a readable message, or an Error named "AbortError"
 * when its AbortSignal fired, so the components can tell the two apart.
 */

// Keep in sync with PROGRESS_STAGES in backend/src/models/Lead.ts.
export const PROGRESS_STAGES = [
  "New",
  "Contacted",
  "In Discussion",
  "Proposal Sent",
  "Won",
  "Lost",
] as const;

export type Lead = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  service: string;
  message: string;
  progress: (typeof PROGRESS_STAGES)[number];
  teamAssigned: string;
  budget: string;
  remarks: string;
  source: "website" | "manual";
  createdAt: string;
  updatedAt: string;
};

export type LeadStats = { total: number; byProgress: Record<string, number> };

/** Saves a partial change to one lead; rejects with a readable Error. */
export type PatchLead = (id: string, changes: Partial<Lead>) => Promise<void>;

export type LeadQuery = {
  search?: string;
  progress?: string[];
  team?: string;
  service?: string;
  from?: string;
  to?: string;
  minBudget?: string;
  maxBudget?: string;
  page?: number;
  limit?: number;
  sort?: string;
  dir?: "asc" | "desc";
  columns?: string[];
};

/** Drops empty values and joins arrays, so the URL only carries real filters. */
function toParams(query: LeadQuery) {
  const params: Record<string, string> = {};
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value)) {
      if (value.length) params[key] = value.join(",");
    } else {
      params[key] = String(value);
    }
  }
  return params;
}

function toError(err: unknown, fallback: string): Error {
  if (axios.isCancel(err)) {
    const abort = new Error("Request cancelled");
    abort.name = "AbortError";
    return abort;
  }
  return new Error(errorMessage(err, fallback));
}

async function call<T>(request: () => Promise<{ data: T }>, fallback: string) {
  try {
    return (await request()).data;
  } catch (err) {
    throw toError(err, fallback);
  }
}

export const leadsApi = {
  list: (query: LeadQuery, signal?: AbortSignal) =>
    call<{ items: Lead[]; total: number; page: number; pages: number }>(
      () => adminApi.get("/leads", { params: toParams(query), signal }),
      "Could not load leads."
    ),

  stats: (query: LeadQuery, signal?: AbortSignal) =>
    call<LeadStats>(
      () =>
        adminApi.get("/leads/stats", {
          params: toParams({ ...query, page: undefined, limit: undefined }),
          signal,
        }),
      "Could not load lead totals."
    ),

  related: (id: string, signal?: AbortSignal) =>
    call<{ items: Lead[] }>(
      () => adminApi.get(`/leads/${id}/related`, { signal }),
      "Could not load related enquiries."
    ),

  create: (lead: Partial<Lead>) =>
    call<Lead>(() => adminApi.post("/leads", lead), "Could not add the lead."),

  patch: (id: string, changes: Partial<Lead>) =>
    call<Lead>(() => adminApi.patch(`/leads/${id}`, changes), "Could not save the change."),

  remove: (id: string) =>
    call<{ message: string }>(() => adminApi.delete(`/leads/${id}`), "Could not delete the lead."),

  /** Downloads the filtered leads as a CSV file. */
  async exportCsv(query: LeadQuery) {
    const blob = await call<Blob>(
      () => adminApi.get("/leads/export", { params: toParams(query), responseType: "blob" }),
      "Could not export leads."
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  },
};

// ── Form validation for manually added leads ────────────────
// Returns an error message, or an empty string when the value is fine.

export function validateName(value: string) {
  const name = value.trim();
  if (!name) return "Name is required.";
  if (name.length > 120) return "Name must be 120 characters or fewer.";
  return "";
}

export function validateEmail(value: string) {
  const email = value.trim();
  if (!email) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  return "";
}
