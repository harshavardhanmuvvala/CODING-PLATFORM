import { query } from "../../db/pool.js";
import { ApiError } from "../../middleware/errorHandler.js";
import type { Difficulty, Problem } from "../../types/domain.js";

interface ProblemRow {
  id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  topics: string[];
  companies: string[];
  prompt: string;
  examples: Problem["examples"];
  constraints: string[];
  acceptance_rate: string;
}

function toProblem(row: ProblemRow): Problem {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    difficulty: row.difficulty,
    topics: row.topics,
    companies: row.companies,
    prompt: row.prompt,
    examples: row.examples,
    constraints: row.constraints,
    acceptanceRate: Number(row.acceptance_rate)
  };
}

export async function listProblems(filters: {
  difficulty?: Difficulty;
  topic?: string;
  company?: string;
  search?: string;
}) {
  const clauses: string[] = [];
  const values: unknown[] = [];

  if (filters.difficulty) {
    values.push(filters.difficulty);
    clauses.push(`difficulty = $${values.length}`);
  }
  if (filters.topic) {
    values.push(filters.topic);
    clauses.push(`$${values.length} = any(topics)`);
  }
  if (filters.company) {
    values.push(filters.company);
    clauses.push(`$${values.length} = any(companies)`);
  }
  if (filters.search) {
    values.push(`%${filters.search}%`);
    clauses.push(`title ilike $${values.length}`);
  }

  const where = clauses.length ? `where ${clauses.join(" and ")}` : "";
  const result = await query<ProblemRow>(
    `select id, slug, title, difficulty, topics, companies, prompt, examples, constraints, acceptance_rate
     from problems ${where}
     order by difficulty, title`,
    values
  );

  return result.rows.map(toProblem);
}

export async function getProblemBySlug(slug: string) {
  const result = await query<ProblemRow>(
    `select id, slug, title, difficulty, topics, companies, prompt, examples, constraints, acceptance_rate
     from problems where slug = $1`,
    [slug]
  );

  if (!result.rows[0]) {
    throw new ApiError(404, "Problem not found");
  }

  return toProblem(result.rows[0]);
}
