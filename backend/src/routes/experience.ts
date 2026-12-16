import { Router, Request, Response } from "express";
import { Experience } from "../models/Experience";
import { authenticate, AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";
import { validateObjectId } from "../middleware/validateObjectId";
import { validateBody } from "../middleware/validateBody";
import { experienceSchema } from "../validation/schemas";

const router = Router();
router.param("id", validateObjectId);

router.get("/", asyncHandler(async (_req: Request, res: Response) => {
  const entries = await Experience.find().sort({ order: -1 });
  res.json({ experience: entries });
}));

router.post("/", authenticate, validateBody(experienceSchema), asyncHandler(async (req: AuthRequest, res: Response) => {
  const entry = await Experience.create(req.body);
  res.status(201).json(entry);
}));

router.put("/:id", authenticate, validateBody(experienceSchema.partial()), asyncHandler(async (req: AuthRequest, res: Response) => {
  const entry = await Experience.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!entry) {
    res.status(404).json({ error: "Experience entry not found" });
    return;
  }
  res.json(entry);
}));

router.delete(
  "/:id",
  authenticate,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const entry = await Experience.findByIdAndDelete(req.params.id);
    if (!entry) {
      res.status(404).json({ error: "Experience entry not found" });
      return;
    }
    res.json({ message: "Experience entry deleted" });
  })
);

export default router;
