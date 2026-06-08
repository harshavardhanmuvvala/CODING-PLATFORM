import { Router } from "express";
import { z } from "zod";
import { getProblemBySlug, listProblems } from "./problems.service.js";

const router = Router();

const querySchema = z.object({
  difficulty: z.enum(["Easy", "Medium", "Hard"]).optional(),
  topic: z.string().optional(),
  company: z.string().optional(),
  search: z.string().optional()
});

router.get("/", async (req, res, next) => {
  try {
    res.json(await listProblems(querySchema.parse(req.query)));
  } catch (error) {
    next(error);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    res.json(await getProblemBySlug(req.params.slug));
  } catch (error) {
    next(error);
  }
});

export default router;
