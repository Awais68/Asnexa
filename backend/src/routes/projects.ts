import { Router, Request, Response } from "express";
import { Project } from "../models/Project";
import { authenticate, AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";
import { validateObjectId } from "../middleware/validateObjectId";
import { validateBody } from "../middleware/validateBody";
import { projectSchema } from "../validation/schemas";

const router = Router();
router.param("id", validateObjectId);

router.get("/", asyncHandler(async (_req: Request, res: Response) => {
  const projects = await Project.find().sort({ order: -1, createdAt: -1 });
  const categories = [
    "All",
    ...new Set(projects.map((p) => p.category)),
  ];
  res.json({ projects, categories });
}));

router.get("/:id", asyncHandler(async (req: Request, res: Response) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404).json({ error: "Project not found" });
    return;
  }
  res.json(project);
}));

router.post("/", authenticate, validateBody(projectSchema), asyncHandler(async (req: AuthRequest, res: Response) => {
  const project = await Project.create(req.body);
  res.status(201).json(project);
}));

router.put("/:id", authenticate, validateBody(projectSchema.partial()), asyncHandler(async (req: AuthRequest, res: Response) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!project) {
    res.status(404).json({ error: "Project not found" });
    return;
  }
  res.json(project);
}));

router.delete(
  "/:id",
  authenticate,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }
    res.json({ message: "Project deleted" });
  })
);

export default router;
