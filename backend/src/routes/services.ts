import { Router, Request, Response } from "express";
import { Service } from "../models/Service";
import { authenticate, AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";
import { validateBody } from "../middleware/validateBody";
import { serviceUpdateSchema } from "../validation/schemas";

const router = Router();

router.get("/", asyncHandler(async (_req: Request, res: Response) => {
  const services = await Service.find().sort({ order: 1 }).select("-pricing -faqs");
  res.json({ services });
}));

router.get("/:slug", asyncHandler(async (req: Request, res: Response) => {
  const service = await Service.findOne({ slug: req.params.slug });
  if (!service) {
    res.status(404).json({ error: "Service not found" });
    return;
  }
  res.json(service);
}));

router.put(
  "/:slug",
  authenticate,
  validateBody(serviceUpdateSchema),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const service = await Service.findOneAndUpdate(
      { slug: req.params.slug },
      req.body,
      { returnDocument: "after", runValidators: true }
    );
    if (!service) {
      res.status(404).json({ error: "Service not found" });
      return;
    }
    res.json(service);
  })
);

export default router;
