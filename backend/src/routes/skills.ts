import { Router, Request, Response } from "express";
import { Skill } from "../models/Skill";
import { authenticate, AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";
import { validateObjectId } from "../middleware/validateObjectId";
import { validateBody } from "../middleware/validateBody";
import { skillSchema } from "../validation/schemas";

const router = Router();
router.param("id", validateObjectId);

router.get("/", asyncHandler(async (_req: Request, res: Response) => {
  const skills = await Skill.find().sort({ order: 1 });
  res.json({ skills });
}));

router.post("/", authenticate, validateBody(skillSchema), asyncHandler(async (req: AuthRequest, res: Response) => {
  const skill = await Skill.create(req.body);
  res.status(201).json(skill);
}));

router.put("/:id", authenticate, validateBody(skillSchema.partial()), asyncHandler(async (req: AuthRequest, res: Response) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!skill) {
    res.status(404).json({ error: "Skill not found" });
    return;
  }
  res.json(skill);
}));

router.delete(
  "/:id",
  authenticate,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) {
      res.status(404).json({ error: "Skill not found" });
      return;
    }
    res.json({ message: "Skill deleted" });
  })
);

export default router;
