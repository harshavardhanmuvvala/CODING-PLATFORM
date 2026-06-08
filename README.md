# AI Coding Interview Platform

A full-stack AI-powered coding interview preparation platform with coding problems, submissions, analytics, AI hints, code review, recommendations, mock interviews, and plagiarism detection.

## Tech Stack

- Frontend: React, TypeScript, Tailwind CSS, Vite
- Backend: Node.js, Express.js, TypeScript
- Database: PostgreSQL
- AI: Modular service layer ready for OpenAI or other model providers
- Future judge sandbox: Docker-based isolated execution

## Project Structure

```text
client/       React application
server/       Express API and domain modules
database/     PostgreSQL schema and seed data
docs/         Architecture, API, deployment, and report
outputs/      User-facing deliverables
work/         Scratch workspace
```

## Quick Start

```bash
npm install
cp server/.env.example server/.env
npm run dev --workspace server
npm run dev --workspace client
```

See [docs/deployment-guide.md](docs/deployment-guide.md) and [docs/api-documentation.md](docs/api-documentation.md) for details.

## Development Phases

1. Authentication + Problem Platform
2. Online Judge
3. Analytics Dashboard
4. AI Hint System
5. Code Review Engine
6. Recommendation Engine
7. Mock Interview System
8. Deployment and Optimization
