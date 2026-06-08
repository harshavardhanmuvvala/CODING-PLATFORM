import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export interface AuthenticatedRequest extends Request {
  user?: { id: string; role: "student" | "admin" };
}

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const header = req.header("authorization");
  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;

  if (!token) {
    return res.status(401).json({ error: "Missing authentication token" });
  }

  try {
    req.user = jwt.verify(token, env.JWT_SECRET) as { id: string; role: "student" | "admin" };
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid authentication token" });
  }
}
