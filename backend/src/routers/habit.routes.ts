import { Router } from "express";

import {
  addHabit,
  getTodayHabit,
  getHabitHistory,
} from "../controllers/habit.controller";

import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post("/", authMiddleware, addHabit);

router.get("/today", authMiddleware, getTodayHabit);

router.get("/history", authMiddleware, getHabitHistory);

export default router;