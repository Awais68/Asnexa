import mongoose, { Schema, Document } from "mongoose";
import { MAX } from "../validation/limits";

export const PROGRESS_STAGES = [
  "New",
  "Contacted",
  "In Discussion",
  "Proposal Sent",
  "Won",
  "Lost",
] as const;

export type ProgressStage = (typeof PROGRESS_STAGES)[number];

/** Fields the admin panel may set or edit. */
export const EDITABLE_FIELDS = [
  "name",
  "email",
  "phone",
  "company",
  "subject",
  "service",
  "message",
  "progress",
  "teamAssigned",
  "budget",
  "remarks",
] as const;

export interface ILead extends Document {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  service: string;
  message: string;
  progress: ProgressStage;
  teamAssigned: string;
  /** Free text as typed ("$5k", "5,000 USD"). */
  budget: string;
  /** Number parsed from `budget`, for filtering and sorting; null if none. */
  budgetValue: number | null;
  remarks: string;
  source: "website" | "manual";
  createdAt: Date;
  updatedAt: Date;
}

/** "$5k" → 5000, "5,000 USD" → 5000, "" → null. */
export function parseBudget(text: string): number | null {
  const match = text.replace(/,/g, "").match(/(\d+(?:\.\d+)?)\s*([kKmM])?/);
  if (!match) return null;
  const base = parseFloat(match[1]);
  const unit = match[2]?.toLowerCase();
  return unit === "k" ? base * 1_000 : unit === "m" ? base * 1_000_000 : base;
}

const text = (max: number) => ({ type: String, trim: true, default: "", maxlength: max });

const LeadSchema = new Schema<ILead>(
  {
    name: { ...text(MAX.name), required: true },
    email: { ...text(MAX.email), required: true, lowercase: true },
    phone: text(40),
    company: text(160),
    subject: text(MAX.title),
    service: text(160),
    message: text(MAX.text),
    progress: { type: String, enum: PROGRESS_STAGES, default: "New" },
    teamAssigned: text(120),
    budget: text(80),
    budgetValue: { type: Number, default: null },
    remarks: text(MAX.text),
    source: { type: String, enum: ["website", "manual"], default: "manual" },
  },
  { timestamps: true }
);

LeadSchema.pre("save", function (next) {
  if (this.isModified("budget")) this.budgetValue = parseBudget(this.budget);
  next();
});

LeadSchema.index({ createdAt: -1 });
LeadSchema.index({ progress: 1, createdAt: -1 });
LeadSchema.index({ email: 1 });

export const Lead = mongoose.model<ILead>("Lead", LeadSchema);
