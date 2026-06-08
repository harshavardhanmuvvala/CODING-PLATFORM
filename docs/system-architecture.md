# System Architecture

```mermaid
flowchart LR
  U["User"] --> C["React + TypeScript Client"]
  C --> A["Express API Gateway"]
  A --> Auth["Auth Module"]
  A --> Problems["Problem Module"]
  A --> Submissions["Submission Module"]
  A --> Analytics["Analytics Module"]
  A --> AI["AI Services"]
  A --> Recs["Recommendation Engine"]
  A --> Interviews["Mock Interview Engine"]
  Submissions --> Judge["Sandbox Judge Runner"]
  Judge --> Runtimes["C++ / Python / Java"]
  AI --> Model["LLM Provider"]
  Auth --> DB[("PostgreSQL")]
  Problems --> DB
  Submissions --> DB
  Analytics --> DB
  Recs --> DB
  Interviews --> DB
```

## Architectural Decisions

- Use a monorepo so frontend, backend, schema, and docs evolve together.
- Keep backend modules independent: auth, problems, submissions, AI, analytics, recommendations, and interviews.
- Store canonical learning data in PostgreSQL, with GIN indexes for topic and company filters.
- Treat the online judge as a separate service boundary in Phase 2 so Docker isolation can be added without changing API consumers.
- Keep AI behavior behind service modules so prompts, providers, and safety rules can be changed independently.

## Phase Plan

1. Authentication + Problem Platform: users, sessions, problem filters, bookmarks, solved tracking.
2. Online Judge: isolated execution, test-case runner, status classification, resource metrics.
3. Analytics Dashboard: acceptance rate, difficulty distribution, topic performance, activity trends.
4. AI Hint System: interviewer-style hints, failed-test explanation, edge-case nudges.
5. Code Review Engine: quality, readability, efficiency, maintainability, refactoring guidance.
6. Recommendation Engine: weak-topic detection, progression graph, spaced review.
7. Mock Interview System: timed sessions, AI interviewer, scored report.
8. Deployment and Optimization: production config, observability, CI/CD, load testing.
