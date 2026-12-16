import { Router, Request, Response } from "express";
import { Message } from "../models/Message";
import { authenticate, AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";
import { validateObjectId } from "../middleware/validateObjectId";
import nodemailer from "nodemailer";
import { env } from "../config/env";
import { buildContactEmail } from "../utils/contactEmail";

const router = Router();
router.param("id", validateObjectId);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizePassword(pw?: string): string {
  return (pw || "").replace(/^["']+|["']+$/g, "").replace(/\s+/g, "");
}

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: env.EMAIL_USER,
    pass: normalizePassword(env.EMAIL_PASSWORD),
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
});

if (env.EMAIL_USER && env.EMAIL_PASSWORD) {
  transporter.verify().catch((err: Error) => {
    console.error("Email transporter not ready", { name: err.name });
  });
} else {
  console.warn(
    "EMAIL_USER/EMAIL_PASSWORD not set — contact form email notifications disabled"
  );
}

async function sendContactEmail(msg: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  await transporter.sendMail({
    from: `"Awais Niaz Portfolio" <${env.EMAIL_FROM || env.EMAIL_USER}>`,
    to: env.CONTACT_TO_EMAIL,
    ...buildContactEmail(msg),
  });
}

router.get("/", authenticate, asyncHandler(async (req: AuthRequest, res: Response) => {
  const { read, limit = "50" } = req.query;
  const filter: Record<string, unknown> = {};
  if (read === "true") filter.read = true;
  if (read === "false") filter.read = false;

  const messages = await Message.find(filter)
    .sort({ createdAt: -1 })
    .limit(parseInt(limit as string, 10));
  const unreadCount = await Message.countDocuments({ read: false });
  res.json({ messages, unreadCount });
}));

router.get("/:id", authenticate, asyncHandler(async (req: AuthRequest, res: Response) => {
  const message = await Message.findById(req.params.id);
  if (!message) {
    res.status(404).json({ error: "Message not found" });
    return;
  }
  res.json(message);
}));

router.post("/", asyncHandler(async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    res.status(400).json({ error: "All fields are required" });
    return;
  }
  // The address becomes the email's Reply-To, so it must be a single address.
  if (typeof email !== "string" || !EMAIL_RE.test(email)) {
    res.status(400).json({ error: "A valid email is required" });
    return;
  }

  const msg = await Message.create({ name, email, subject, message });

  void (async () => {
    try {
      await sendContactEmail(msg.toObject());
      await Message.findByIdAndUpdate(msg._id, { emailStatus: "sent" });
    } catch (err) {
      console.error("Email send failed", { name: err instanceof Error ? err.name : "UnknownError" });
      await Message.findByIdAndUpdate(msg._id, { emailStatus: "failed" });
    }
  })().catch((err) => console.error("Could not record email status", {
    name: err instanceof Error ? err.name : "UnknownError",
  }));

  res.status(201).json({
    message: "Message sent successfully",
    id: msg._id,
    emailStatus: "queued",
  });
}));

router.put(
  "/:id/read",
  authenticate,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const msg = await Message.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { returnDocument: "after" }
    );
    if (!msg) {
      res.status(404).json({ error: "Message not found" });
      return;
    }
    res.json(msg);
  })
);

router.delete(
  "/:id",
  authenticate,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const msg = await Message.findByIdAndDelete(req.params.id);
    if (!msg) {
      res.status(404).json({ error: "Message not found" });
      return;
    }
    res.json({ message: "Message deleted" });
  })
);

export default router;
