export type Difficulty = "Easy" | "Medium" | "Hard";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  createdAt: string;
}

export interface Problem {
  id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  topics: string[];
  companies: string[];
  prompt: string;
  examples: Array<{ input: string; output: string; explanation?: string }>;
  constraints: string[];
  acceptanceRate: number;
}

export interface SubmissionResult {
  status:
    | "Accepted"
    | "Wrong Answer"
    | "Time Limit Exceeded"
    | "Runtime Error"
    | "Compilation Error";
  executionTimeMs: number;
  memoryKb: number;
  passedTests: number;
  totalTests: number;
  details: string;
}
