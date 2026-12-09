import mongoose, { Schema, Document } from "mongoose";
import { MAX } from "../validation/limits";

export interface ISkillDetailed extends Document {
  name: string;
  description: string;
  icon: string;
  tint: string;
  category: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const SkillSchema = new Schema<ISkillDetailed>(
  {
    name: { type: String, required: true, maxlength: MAX.name },
    description: { type: String, maxlength: MAX.text },
    icon: { type: String, maxlength: MAX.tag },
    tint: { type: String, default: "slate", maxlength: MAX.tag },
    category: { type: String, default: "general", maxlength: MAX.tag },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

SkillSchema.index({ category: 1, order: 1 });

export const Skill = mongoose.model<ISkillDetailed>("Skill", SkillSchema);
