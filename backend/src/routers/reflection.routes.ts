import { Router } from "express";

import {
  addReflection,
  getTodayReflection,
  getReflectionHistory,
} from "../controllers/reflection.controller";

import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

// Save / Update today's reflection
router.post("/", authMiddleware, addReflection);

// Get today's reflection
router.get("/today", authMiddleware, getTodayReflection);

// Get reflection history
router.get("/history", authMiddleware, getReflectionHistory);

export default router;