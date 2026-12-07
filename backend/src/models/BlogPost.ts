import mongoose, { Schema, Document } from "mongoose";
import { MAX } from "../validation/limits";

export interface IBlogPost extends Document {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content?: string;
  categories: string[];
  author: string;
  image?: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    title: { type: String, required: true, maxlength: MAX.title },
    slug: { type: String, unique: true, index: true, maxlength: MAX.slug },
    date: { type: String, required: true, maxlength: MAX.tag },
    excerpt: { type: String, required: true, maxlength: MAX.text },
    content: { type: String, maxlength: MAX.content },
    categories: [{ type: String, maxlength: MAX.tag }],
    author: { type: String, default: "Awais Niaz", maxlength: MAX.name },
    image: { type: String, maxlength: MAX.url },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

BlogPostSchema.index({ categories: 1, date: -1 });

export const BlogPost = mongoose.model<IBlogPost>("BlogPost", BlogPostSchema);
