import { Router, Response } from "express";
import multer from "multer";
import { randomUUID } from "crypto";
import { authenticate, AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";
import { detectImageType } from "../utils/imageType";
import cloudinary from "../config/cloudinary";
import path from "path";
import fs from "fs";
import { env } from "../config/env";

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);

const uploadDir = path.join(__dirname, "../../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const unsupported = () =>
  Object.assign(new Error("Only JPEG, PNG or WebP images are allowed"), {
    status: 415,
  });

// Kept in memory (capped) so the bytes can be checked before anything is
// written to disk or sent to Cloudinary.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_UPLOAD_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => {
    // SVG is rejected here: it can carry script and runs on our origin.
    if (!ALLOWED_MIME.has(file.mimetype)) {
      cb(unsupported());
      return;
    }
    cb(null, true);
  },
});

const router = Router();

router.post(
  "/",
  authenticate,
  upload.single("file"),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    if (!req.file) {
      res.status(400).json({ error: "No file uploaded" });
      return;
    }

    const type = detectImageType(req.file.buffer);
    if (!type || type.mime !== req.file.mimetype) {
      throw unsupported();
    }

    const useCloudinary =
      env.CLOUDINARY_CLOUD_NAME &&
      env.CLOUDINARY_API_KEY &&
      env.CLOUDINARY_API_SECRET;

    if (useCloudinary) {
      try {
        const dataUri = `data:${type.mime};base64,${req.file.buffer.toString("base64")}`;
        const result = await cloudinary.uploader.upload(dataUri, {
          folder: "awais-portfolio",
          resource_type: "image",
        });
        res.json({ url: result.secure_url, publicId: result.public_id });
      } catch (err) {
        console.error("Cloudinary upload failed", {
          name: err instanceof Error ? err.name : "UnknownError",
        });
        res.status(502).json({ error: "Cloudinary upload failed" });
      }
      return;
    }

    // The stored name comes from the detected type, never the client's name.
    const filename = `${randomUUID()}.${type.ext}`;
    await fs.promises.writeFile(path.join(uploadDir, filename), req.file.buffer);
    res.json({ url: `/uploads/${filename}` });
  })
);

export default router;
