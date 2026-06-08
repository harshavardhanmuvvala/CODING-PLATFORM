# API Documentation

Base URL: `http://localhost:4000/api`

## Health

`GET /health`

Returns service status.

## Authentication

`POST /auth/register`

```json
{
  "name": "Maya Patel",
  "email": "maya@example.com",
  "password": "password123"
}
```

`POST /auth/login`

```json
{
  "email": "maya@example.com",
  "password": "password123"
}
```

Both return `{ "user": {}, "token": "jwt" }`.

## Problems

`GET /problems?difficulty=Medium&topic=Graphs&company=Google&search=course`

Returns filtered coding problems.

`GET /problems/:slug`

Returns a full problem prompt with examples and constraints.

## Submissions

`POST /submissions`

Requires `Authorization: Bearer <token>`.

```json
{
  "problemId": "uuid",
  "language": "python",
  "code": "def solve(...): ..."
}
```

Returns status, execution time, memory usage, and test counts.

## AI

`POST /ai/hint`

Returns an interviewer-style hint that avoids revealing the complete solution.

`POST /ai/code-review`

Returns quality, readability, efficiency, and maintainability scores with suggestions.

## Analytics

`GET /analytics/me`

Returns solved count, acceptance rate, topic-wise performance, streak, weekly activity, and monthly activity.

## Recommendations

`GET /recommendations`

Returns prioritized next problems and the reason each was recommended.

## Interviews

`POST /interviews/mock`

Creates a timed mock interview session with question slugs and scoring rubric.
