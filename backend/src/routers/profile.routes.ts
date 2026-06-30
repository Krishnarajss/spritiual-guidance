import { Router } from "express";

import {
  getProfile,
  updateProfile,
} from "../controllers/profile.controller";

import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

// GET Profile
router.get("/", authMiddleware, getProfile);

// UPDATE Profile
router.put("/", authMiddleware, updateProfile);

export default router;