import mongoose, { Schema, Document } from "mongoose";
import { MAX } from "../validation/limits";

export interface IProject extends Document {
  title: string;
  category: string;
  tags: string[];
  description: string;
  href?: string;
  github?: string;
  isPrivate?: boolean;
  image?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, maxlength: MAX.title },
    category: { type: String, required: true, index: true, maxlength: MAX.short },
    tags: [{ type: String, maxlength: MAX.tag }],
    description: { type: String, required: true, maxlength: MAX.text },
    href: { type: String, maxlength: MAX.url },
    github: { type: String, maxlength: MAX.url },
    isPrivate: { type: Boolean, default: false },
    image: { type: String, maxlength: MAX.url },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProjectSchema.index({ category: 1, order: -1 });

export const Project = mongoose.model<IProject>("Project", ProjectSchema);
