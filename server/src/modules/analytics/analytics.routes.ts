import { Router } from "express";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();

router.get("/me", requireAuth, (_req, res) => {
  res.json({
    problemsSolved: 42,
    acceptanceRate: 71,
    averageDifficulty: "Medium",
    dailyStreak: 8,
    topicPerformance: [
      { topic: "Arrays", score: 92 },
      { topic: "Trees", score: 58 },
      { topic: "Dynamic Programming", score: 64 },
      { topic: "Graphs", score: 47 }
    ],
    weeklyActivity: [
      { day: "Mon", solved: 3 },
      { day: "Tue", solved: 2 },
      { day: "Wed", solved: 5 },
      { day: "Thu", solved: 1 },
      { day: "Fri", solved: 4 },
      { day: "Sat", solved: 6 },
      { day: "Sun", solved: 2 }
    ]
  });
});

export default router;
