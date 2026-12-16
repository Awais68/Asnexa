import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import multer from "multer";
import { env } from "../config/env";

type HttpError = Error & {
  status?: number;
  statusCode?: number;
  code?: number | string;
  expose?: boolean;
};

/** Maps known client-caused errors to a 4xx; null means it is our fault. */
function clientError(err: HttpError): { status: number; error: string } | null {
  if (err instanceof mongoose.Error.ValidationError) {
    const first = Object.values(err.errors)[0];
    return { status: 400, error: first?.message ?? "Invalid input" };
  }
  if (err instanceof mongoose.Error.CastError) {
    return { status: 400, error: `Invalid value for ${err.path}` };
  }
  if (err instanceof multer.MulterError) {
    return err.code === "LIMIT_FILE_SIZE"
      ? { status: 413, error: "File too large" }
      : { status: 400, error: err.message };
  }
  // Duplicate key, e.g. a blog post slug that already exists.
  if (err.code === 11000) {
    return { status: 409, error: "A record with that value already exists" };
  }
  // body-parser errors (malformed JSON, payload too large) carry a 4xx status
  // and a message that is safe to show.
  const status = err.status ?? err.statusCode;
  if (status && status >= 400 && status < 500) {
    return { status, error: err.expose === false ? "Bad request" : err.message };
  }
  return null;
}

export function errorHandler(
  err: HttpError,
  _req: Request,
  res: Response,
  next: NextFunction
) {
  if (res.headersSent) {
    next(err);
    return;
  }

  const known = clientError(err);
  if (known) {
    res.status(known.status).json({ error: known.error });
    return;
  }

  // Error messages can contain submitted values, query fragments or connection
  // details. Keep production diagnostics useful without serializing them.
  console.error("Unhandled request error", {
    name: err.name,
    status: err.status ?? err.statusCode ?? 500,
    code: typeof err.code === "string" || typeof err.code === "number" ? err.code : undefined,
  });
  res.status(500).json({
    error:
      env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
  });
}
