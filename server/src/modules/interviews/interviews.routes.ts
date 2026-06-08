import { Router } from "express";
import { randomUUID } from "node:crypto";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();

router.post("/mock", requireAuth, (_req, res) => {
  res.status(201).json({
    interviewId: randomUUID(),
    mode: "company-specific",
    durationMinutes: 45,
    interviewerPersona: "supportive senior engineer",
    questionSlugs: ["two-sum", "validate-binary-search-tree"],
    rubric: ["problem solving", "coding", "optimization", "communication"]
  });
});

export default router;
