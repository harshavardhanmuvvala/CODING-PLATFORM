import cors from "cors";
import express from "express";
import helmet from "helmet";
import analyticsRoutes from "./modules/analytics/analytics.routes.js";
import aiRoutes from "./modules/ai/ai.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";
import interviewsRoutes from "./modules/interviews/interviews.routes.js";
import problemsRoutes from "./modules/problems/problems.routes.js";
import recommendationsRoutes from "./modules/recommendations/recommendations.routes.js";
import submissionsRoutes from "./modules/submissions/submissions.routes.js";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "ai-coding-interview-platform" });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/problems", problemsRoutes);
  app.use("/api/submissions", submissionsRoutes);
  app.use("/api/ai", aiRoutes);
  app.use("/api/analytics", analyticsRoutes);
  app.use("/api/recommendations", recommendationsRoutes);
  app.use("/api/interviews", interviewsRoutes);

  app.use(errorHandler);

  return app;
}
