import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, (_req, res) => {
  res.json([
    {
      problemSlug: "validate-binary-search-tree",
      reason: "Tree accuracy is trending below your average. This problem strengthens recursive invariants."
    },
    {
      problemSlug: "course-schedule",
      reason: "Graph prerequisites are a good next step after your recent array/string progress."
    }
  ]);
});

export default router;
