import type { SubmissionResult } from "../../types/domain.js";

export async function evaluateSubmission(input: {
  language: "cpp" | "python" | "java";
  code: string;
  problemId: string;
}): Promise<SubmissionResult> {
  // Phase 2 replaces this deterministic preview with Docker-isolated execution.
  const hasCode = input.code.trim().length > 20;

  return {
    status: hasCode ? "Accepted" : "Wrong Answer",
    executionTimeMs: hasCode ? 42 : 5,
    memoryKb: hasCode ? 18_432 : 8_192,
    passedTests: hasCode ? 12 : 3,
    totalTests: 12,
    details: hasCode
      ? "Preview judge accepted the submission. Configure the sandbox runner in Phase 2."
      : "Submission is too short to satisfy the preview evaluator."
  };
}
