import { Router, Request, Response } from "express";
import { BlogPost } from "../models/BlogPost";
import { authenticate, AuthRequest, isAdminRequest } from "../middleware/auth";
import { asyncHandler } from "../utils/asyncHandler";
import { validateObjectId } from "../middleware/validateObjectId";
import { validateBody } from "../middleware/validateBody";
import { blogPostSchema } from "../validation/schemas";

const router = Router();
router.param("id", validateObjectId);

router.get("/", asyncHandler(async (_req: Request, res: Response) => {
  const posts = await BlogPost.find({ published: true })
    .sort({ date: -1 })
    .select("-content");
  const categories = [
    "All",
    ...new Set(posts.flatMap((p) => p.categories)),
  ];
  res.json({ posts, categories });
}));

router.get("/all", authenticate, asyncHandler(async (req: AuthRequest, res: Response) => {
  const posts = await BlogPost.find().sort({ date: -1 });
  res.json({ posts });
}));

router.get("/:id", asyncHandler(async (req: Request, res: Response) => {
  // Drafts stay hidden unless the caller is the admin.
  const filter = isAdminRequest(req)
    ? { _id: req.params.id }
    : { _id: req.params.id, published: true };
  const post = await BlogPost.findOne(filter);
  if (!post) {
    res.status(404).json({ error: "Blog post not found" });
    return;
  }
  res.json(post);
}));

router.get(
  "/slug/:slug",
  asyncHandler(async (req: Request, res: Response) => {
    const post = await BlogPost.findOne({ slug: req.params.slug, published: true });
    if (!post) {
      res.status(404).json({ error: "Blog post not found" });
      return;
    }
    res.json(post);
  })
);

router.post("/", authenticate, validateBody(blogPostSchema), asyncHandler(async (req: AuthRequest, res: Response) => {
  const slug =
    req.body.slug ||
    req.body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  const post = await BlogPost.create({ ...req.body, slug });
  res.status(201).json(post);
}));

router.put("/:id", authenticate, validateBody(blogPostSchema.partial()), asyncHandler(async (req: AuthRequest, res: Response) => {
  const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!post) {
    res.status(404).json({ error: "Blog post not found" });
    return;
  }
  res.json(post);
}));

router.delete(
  "/:id",
  authenticate,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    if (!post) {
      res.status(404).json({ error: "Blog post not found" });
      return;
    }
    res.json({ message: "Blog post deleted" });
  })
);

export default router;
