import { Router } from "express";

import {
  addReflection,
  updateReflection,
  getTodayReflection,
  getReflectionHistory,
} from "../controllers/reflection.controller";

import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

// Save / Update today's reflection
router.post("/", authMiddleware, addReflection);

router.post("/update", authMiddleware, updateReflection);
// Get today's reflection
router.get("/today", authMiddleware, getTodayReflection);

// Get reflection history
router.get("/history", authMiddleware, getReflectionHistory);

export default router;