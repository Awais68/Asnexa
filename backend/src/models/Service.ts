import mongoose, { Schema, Document } from "mongoose";
import { MAX } from "../validation/limits";

interface IPricingTier {
  name: string;
  price: string;
  unit: string;
  features: string[];
  popular?: boolean;
}

interface IHowItWorks {
  title: string;
  description: string;
}

interface IFaq {
  q: string;
  a: string;
}

export interface IService extends Document {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  icon: string;
  accent: string;
  bullets: string[];
  included: string[];
  tech: string[];
  howItWorks: IHowItWorks[];
  pricing: IPricingTier[];
  faqs: IFaq[];
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    slug: { type: String, unique: true, index: true, maxlength: MAX.slug },
    title: { type: String, required: true, maxlength: MAX.title },
    subtitle: { type: String, maxlength: MAX.title },
    description: { type: String, required: true, maxlength: MAX.text },
    shortDescription: { type: String, maxlength: MAX.text },
    icon: { type: String, maxlength: MAX.tag },
    accent: { type: String, maxlength: MAX.tag },
    bullets: [{ type: String, maxlength: MAX.title }],
    included: [{ type: String, maxlength: MAX.title }],
    tech: [{ type: String, maxlength: MAX.tag }],
    howItWorks: [
      {
        title: { type: String, maxlength: MAX.title },
        description: { type: String, maxlength: MAX.text },
      },
    ],
    pricing: [
      {
        name: { type: String, maxlength: MAX.short },
        price: { type: String, maxlength: MAX.tag },
        unit: { type: String, maxlength: MAX.tag },
        features: [{ type: String, maxlength: MAX.title }],
        popular: Boolean,
      },
    ],
    faqs: [
      {
        q: { type: String, maxlength: MAX.title },
        a: { type: String, maxlength: MAX.text },
      },
    ],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Service = mongoose.model<IService>("Service", ServiceSchema);
