import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();

const hintSchema = z.object({
  problemSlug: z.string(),
  code: z.string().optional(),
  failedCase: z.string().optional()
});

router.post("/hint", requireAuth, (req, res) => {
  const payload = hintSchema.parse(req.body);
  res.json({
    problemSlug: payload.problemSlug,
    hint: "Focus on the invariant your algorithm maintains after each iteration. Check the smallest input and the first failing edge case before changing the whole approach.",
    revealLevel: "interviewer-nudge"
  });
});

router.post("/code-review", requireAuth, (req, res) => {
  z.object({ code: z.string().min(1), language: z.string() }).parse(req.body);
  res.json({
    qualityScore: 82,
    readabilityScore: 86,
    efficiencyScore: 78,
    maintainabilityScore: 84,
    suggestions: [
      "Name helper functions around intent, not mechanics.",
      "Document the main complexity tradeoff near the algorithm entry point.",
      "Add explicit handling for empty and single-element inputs."
    ]
  });
});

export default router;
