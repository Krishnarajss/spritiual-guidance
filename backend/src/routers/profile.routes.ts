import { Router } from "express";

import {
  getProfile,
  createProfile,
  updateProfile,
} from "../controllers/profile.controller";

import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

// GET Profile
router.get("/get", authMiddleware, getProfile);
//create Profile
router.post("/create",authMiddleware,createProfile);
// UPDATE Profile
router.put("/update", authMiddleware, updateProfile);

export default router;