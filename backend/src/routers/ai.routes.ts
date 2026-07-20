import { Router } from "express";
import { askQuestion } from "../controllers/ai.controller";

const router = Router();

router.post("/ask", askQuestion);

export default router;