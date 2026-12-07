import mongoose, { Schema, Document } from "mongoose";
import { MAX } from "../validation/limits";

export interface IMessage extends Document {
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  emailStatus: "queued" | "sent" | "failed";
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>(
  {
    name: { type: String, required: true, maxlength: MAX.name },
    email: { type: String, required: true, maxlength: MAX.email },
    subject: { type: String, required: true, maxlength: MAX.title },
    message: { type: String, required: true, maxlength: MAX.text },
    read: { type: Boolean, default: false, index: true },
    emailStatus: {
      type: String,
      enum: ["queued", "sent", "failed"],
      default: "queued",
    },
  },
  { timestamps: true }
);

MessageSchema.index({ read: 1, createdAt: -1 });

export const Message = mongoose.model<IMessage>("Message", MessageSchema);
