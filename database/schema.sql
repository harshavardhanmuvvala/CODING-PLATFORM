create extension if not exists "uuid-ossp";

create type user_role as enum ('student', 'admin');
create type difficulty as enum ('Easy', 'Medium', 'Hard');
create type submission_status as enum (
  'Accepted',
  'Wrong Answer',
  'Time Limit Exceeded',
  'Runtime Error',
  'Compilation Error'
);

create table users (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null unique,
  password_hash text not null,
  role user_role not null default 'student',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table problems (
  id uuid primary key default uuid_generate_v4(),
  slug text not null unique,
  title text not null,
  difficulty difficulty not null,
  topics text[] not null default '{}',
  companies text[] not null default '{}',
  prompt text not null,
  examples jsonb not null default '[]',
  constraints text[] not null default '{}',
  editorial text,
  acceptance_rate numeric(5,2) not null default 0,
  created_at timestamptz not null default now()
);

create table test_cases (
  id uuid primary key default uuid_generate_v4(),
  problem_id uuid not null references problems(id) on delete cascade,
  input jsonb not null,
  expected_output jsonb not null,
  is_hidden boolean not null default true,
  time_limit_ms integer not null default 2000,
  memory_limit_mb integer not null default 256,
  created_at timestamptz not null default now()
);

create table submissions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  problem_id uuid not null references problems(id) on delete cascade,
  language text not null check (language in ('cpp', 'python', 'java')),
  code text not null,
  status submission_status not null,
  execution_time_ms integer not null,
  memory_kb integer not null,
  passed_tests integer not null,
  total_tests integer not null,
  created_at timestamptz not null default now()
);

create table progress_tracking (
  user_id uuid not null references users(id) on delete cascade,
  problem_id uuid not null references problems(id) on delete cascade,
  solved boolean not null default false,
  bookmarked boolean not null default false,
  attempts integer not null default 0,
  best_status submission_status,
  last_attempt_at timestamptz,
  primary key (user_id, problem_id)
);

create table interviews (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  mode text not null,
  company text,
  duration_minutes integer not null,
  problem_ids uuid[] not null default '{}',
  report jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table recommendations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references users(id) on delete cascade,
  problem_id uuid not null references problems(id) on delete cascade,
  reason text not null,
  priority integer not null default 0,
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);

create table plagiarism_flags (
  id uuid primary key default uuid_generate_v4(),
  submission_id uuid not null references submissions(id) on delete cascade,
  compared_submission_id uuid references submissions(id) on delete set null,
  similarity_score numeric(5,2) not null,
  method text not null,
  notes text,
  created_at timestamptz not null default now()
);

create index idx_problems_topics on problems using gin (topics);
create index idx_problems_companies on problems using gin (companies);
create index idx_submissions_user_created on submissions(user_id, created_at desc);
create index idx_recommendations_user_priority on recommendations(user_id, priority desc);
