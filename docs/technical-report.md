# Technical Report

## Overview

This project implements the foundation for a production-grade AI coding interview platform. It combines problem practice, code submission, learning analytics, AI tutoring, code review, personalized recommendations, mock interviews, and plagiarism detection.

## Current Implementation

- Monorepo with React client and Express API.
- Modular backend routes for authentication, problems, submissions, analytics, AI, recommendations, and interviews.
- PostgreSQL schema for users, problems, test cases, submissions, interviews, recommendations, progress tracking, and plagiarism flags.
- Frontend screens for landing, problem list, code editor, dashboard, profile, interview mode, and leaderboard.
- Documentation for architecture, APIs, deployment, and testing.

## Online Judge Design

The current submission service contains a deterministic preview evaluator. Phase 2 should replace it with a Docker-isolated worker that:

- Compiles or runs user code in a temporary directory.
- Disables network access.
- Applies CPU, memory, process, and wall-clock limits.
- Streams test cases into stdin or a generated harness.
- Produces normalized statuses: accepted, wrong answer, TLE, runtime error, compilation error.

## AI Design

AI capabilities are exposed through backend routes and should be implemented as provider-agnostic services:

- Hint Generation Engine
- Complexity Analyzer
- Code Review Engine
- Recommendation System
- Interview Feedback Generator

The assistant should act as an interviewer: ask leading questions, identify invariants, explain failed tests, and avoid giving full solutions unless explicitly configured for editorial mode.

## Recommendation Design

Recommendations should combine:

- Topic mastery from solved history.
- Recent failed submissions.
- Difficulty progression.
- Time-to-solve trends.
- Interview target companies.

## Improvements

- Add refresh tokens and password reset.
- Add role-based admin problem management.
- Add real judge runner with queueing.
- Add AI prompt templates and evaluation fixtures.
- Add CI/CD, observability, and rate limiting.
