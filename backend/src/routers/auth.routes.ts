import { Router } from "express";

import {
  registerUser,
  loginUser,
  getProfile,
} from "../controllers/auth.controller";

import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

/*
    POST /api/auth/register
*/
router.post("/register", registerUser);

/*
    POST /api/auth/login
*/
router.post("/login",loginUser);

/*
    GET /api/auth/profile
*/
router.get("/me", authMiddleware, getProfile);

export default router;