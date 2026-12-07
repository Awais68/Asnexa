import mongoose, { Schema, Document } from "mongoose";
import { MAX } from "../validation/limits";

export interface IExperience extends Document {
  period: string;
  role: string;
  company: string;
  description: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    period: { type: String, required: true, maxlength: MAX.tag },
    role: { type: String, required: true, maxlength: MAX.short },
    company: { type: String, required: true, maxlength: MAX.short },
    description: { type: String, required: true, maxlength: MAX.text },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ExperienceSchema.index({ order: -1 });

export const Experience = mongoose.model<IExperience>(
  "Experience",
  ExperienceSchema
);
