import { Router } from "express";
import { askQuestion } from "../controllers/ai.controller";
import { authMiddleware } from "../middleware/auth.middleware";
const router = Router();

router.post("/ask", authMiddleware,askQuestion);

export default router;