// ─────────────────────────────────────────────────────────────
// Website enquiries → the `leads` collection shown in /admin/leads.
//
// Writes the same document shape as the backend's mongoose model
// (backend/src/models/Lead.ts), so the admin API reads these exactly like
// manually added leads, provided MONGODB_URI names the same database as the
// backend's MONGODB_URI. The success log prints the database for that reason. Called from /api/contact and the assistant's
// capture_lead tool: it never throws, and every failure, including a missing
// MONGODB_URI, is logged with a [leads] prefix. Resolves true when the lead is
// stored (or already was).
// ─────────────────────────────────────────────────────────────

import "server-only";

import { createHash } from "node:crypto";
import { getDb } from "@/pf/lib/mongo";

const COLLECTION = "leads";
/** A resubmission of the same message on the same UTC day is not a new lead. */
const DEDUPE_WINDOW_MS = 24 * 60 * 60 * 1000;

let indexReady: Promise<unknown> | null = null;

export type WebsiteLead = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
  service?: string;
  budget?: string;
};

/** Keep in sync with parseBudget in backend/src/models/Lead.ts. */
function parseBudget(text: string): number | null {
  const match = text.replace(/,/g, "").match(/(\d+(?:\.\d+)?)\s*([kKmM])?/);
  if (!match) return null;
  const base = parseFloat(match[1]);
  const unit = match[2]?.toLowerCase();
  return unit === "k" ? base * 1_000 : unit === "m" ? base * 1_000_000 : base;
}

export async function recordLead(lead: WebsiteLead): Promise<boolean> {
  try {
    const db = await getDb();
    if (!db) {
      console.error("[leads] MONGODB_URI is not set: website lead not recorded");
      return false;
    }
    const leads = db.collection(COLLECTION);

    // A unique key rather than a lookup, so a double-click that fires two
    // requests at once still produces one lead.
    indexReady ??= leads
      .createIndex(
        { dedupeKey: 1 },
        { unique: true, partialFilterExpression: { dedupeKey: { $exists: true } } }
      )
      .catch((err) => {
        indexReady = null;
        throw err;
      });
    await indexReady;

    const email = lead.email.toLowerCase();
    const now = new Date();
    const dedupeKey = createHash("sha256")
      .update(`${email}\n${lead.message}\n${Math.floor(now.getTime() / DEDUPE_WINDOW_MS)}`)
      .digest("hex");

    const budget = lead.budget ?? "";
    const { insertedId } = await leads.insertOne({
      name: lead.name,
      email,
      phone: "",
      company: lead.company ?? "",
      subject: lead.subject,
      service: lead.service ?? "",
      message: lead.message,
      progress: "New",
      teamAssigned: "",
      budget,
      budgetValue: parseBudget(budget),
      remarks: "",
      source: "website",
      dedupeKey,
      createdAt: now,
      updatedAt: now,
    });
    console.info(`[leads] saved ${insertedId} to ${db.databaseName}.${COLLECTION}`);
    return true;
  } catch (err) {
    if ((err as { code?: number }).code === 11000) return true; // already recorded
    console.error("[leads] could not record website lead:", err);
    return false;
  }
}
