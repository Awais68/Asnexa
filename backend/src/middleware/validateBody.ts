import { Request, Response, NextFunction } from "express";
import { z } from "zod";

/**
 * Replaces req.body with the schema's parsed output, so handlers only ever
 * pass allowlisted, size-checked fields to Mongoose. Invalid bodies get a
 * 400 naming the first bad field.
 */
export function validateBody(schema: z.ZodType) {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body ?? {});
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      const field = issue?.path.join(".") || "body";
      res.status(400).json({ error: `Invalid ${field}: ${issue?.message ?? "invalid input"}` });
      return;
    }
    req.body = parsed.data;
    next();
  };
}
