# Testing Strategy

## Backend

- Unit test service functions for auth, recommendation scoring, complexity analysis, and judge result classification.
- Integration test API routes with a disposable PostgreSQL database.
- Contract test request and response schemas for frontend consumers.
- Security test authentication, authorization, rate limits, and payload limits.

## Frontend

- Component tests for filters, editor actions, dashboard rendering, and interview flows.
- Accessibility checks for keyboard navigation, labels, color contrast, and focus states.
- End-to-end tests for registration, login, problem solving, submission, AI hint request, and dashboard review.

## Judge

- Golden tests for each supported language.
- Resource tests for time limit exceeded, memory pressure, runtime error, and compilation error.
- Sandbox escape regression tests before production rollout.

## AI

- Prompt regression tests for hint boundaries and no-solution leakage.
- Evaluation fixtures for code review accuracy, complexity explanations, and edge-case suggestions.
