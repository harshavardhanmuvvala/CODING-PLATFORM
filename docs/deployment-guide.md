# Deployment Guide

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create backend environment:

```bash
cp server/.env.example server/.env
```

3. Create database:

```bash
createdb ai_interview_platform
psql ai_interview_platform < database/schema.sql
psql ai_interview_platform < database/seed.sql
```

4. Start services:

```bash
npm run dev --workspace server
npm run dev --workspace client
```

## Production Deployment

- Build frontend with `npm run build --workspace client`.
- Build backend with `npm run build --workspace server`.
- Run PostgreSQL with managed backups, connection pooling, and TLS.
- Store secrets in a vault or platform secret manager.
- Deploy the judge runner as an isolated worker with Docker, CPU limits, memory limits, network disabled execution, and per-run timeouts.
- Add reverse proxy routing:
  - `/api/*` to the Express API
  - `/*` to the built React app

## Observability

- Track request latency, judge latency, AI latency, submission status distribution, and failed authentication attempts.
- Log submission execution metadata, never raw secret values.
- Add alerts for judge queue depth and model-provider errors.
