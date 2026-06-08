import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import { query } from "../../db/pool.js";
import { ApiError } from "../../middleware/errorHandler.js";
import type { User } from "../../types/domain.js";

interface UserRow {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  password_hash: string;
  created_at: Date;
}

function toUser(row: UserRow): User {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    createdAt: row.created_at.toISOString()
  };
}

function signToken(user: Pick<User, "id" | "role">) {
  return jwt.sign({ id: user.id, role: user.role }, env.JWT_SECRET, { expiresIn: "7d" });
}

export async function registerUser(input: { name: string; email: string; password: string }) {
  const passwordHash = await bcrypt.hash(input.password, 12);
  const result = await query<UserRow>(
    `insert into users (name, email, password_hash)
     values ($1, $2, $3)
     returning id, name, email, role, password_hash, created_at`,
    [input.name, input.email.toLowerCase(), passwordHash]
  );

  const user = toUser(result.rows[0]);
  return { user, token: signToken(user) };
}

export async function loginUser(input: { email: string; password: string }) {
  const result = await query<UserRow>(
    `select id, name, email, role, password_hash, created_at from users where email = $1`,
    [input.email.toLowerCase()]
  );

  const row = result.rows[0];
  if (!row || !(await bcrypt.compare(input.password, row.password_hash))) {
    throw new ApiError(401, "Invalid email or password");
  }

  const user = toUser(row);
  return { user, token: signToken(user) };
}
