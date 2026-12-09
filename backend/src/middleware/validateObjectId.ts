import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

/**
 * router.param("id", validateObjectId) rejects malformed ids with 400 before
 * any handler runs, so Mongoose never throws a CastError for them.
 */
export function validateObjectId(
  _req: Request,
  res: Response,
  next: NextFunction,
  value: string
) {
  if (!mongoose.isValidObjectId(value)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  next();
}
