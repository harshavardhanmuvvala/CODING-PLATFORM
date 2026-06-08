import { Router } from "express";
import { z } from "zod";
import { query } from "../../db/pool.js";
import { requireAuth, type AuthenticatedRequest } from "../../middleware/auth.js";
import { evaluateSubmission } from "./judge.service.js";

const router = Router();

const createSubmissionSchema = z.object({
  problemId: z.string().uuid(),
  language: z.enum(["cpp", "python", "java"]),
  code: z.string().min(1)
});

router.post("/", requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const payload = createSubmissionSchema.parse(req.body);
    const result = await evaluateSubmission(payload);

    const saved = await query(
      `insert into submissions
       (user_id, problem_id, language, code, status, execution_time_ms, memory_kb, passed_tests, total_tests)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       returning id, created_at`,
      [
        req.user!.id,
        payload.problemId,
        payload.language,
        payload.code,
        result.status,
        result.executionTimeMs,
        result.memoryKb,
        result.passedTests,
        result.totalTests
      ]
    );

    res.status(201).json({ id: saved.rows[0].id, createdAt: saved.rows[0].created_at, result });
  } catch (error) {
    next(error);
  }
});

export default router;
