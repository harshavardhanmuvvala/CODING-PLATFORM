import { Router } from "express";
import { z } from "zod";
import { loginUser, registerUser } from "./auth.service.js";

const router = Router();

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

router.post("/register", async (req, res, next) => {
  try {
    const payload = registerSchema.parse(req.body);
    res.status(201).json(await registerUser(payload));
  } catch (error) {
    next(error);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const payload = loginSchema.parse(req.body);
    res.json(await loginUser(payload));
  } catch (error) {
    next(error);
  }
});

export default router;
