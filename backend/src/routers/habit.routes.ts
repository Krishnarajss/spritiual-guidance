import { Router } from "express";

import {
  createHabit,
  updateHabit,
  getTodayHabit,
  getHabitHistory,
} from "../controllers/habit.controller";

import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post("/", authMiddleware, createHabit);
router.post("/update", authMiddleware, updateHabit);

router.get("/today", authMiddleware, getTodayHabit);

router.get("/history", authMiddleware, getHabitHistory);

export default router;