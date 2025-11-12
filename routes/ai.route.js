import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import { generateFileQuiz,generateFileSummary } from "../controllers/ai.controller.js";
import { get } from "http";

const router = express.Router();

// Route for summary
router.get("/:id/summary", protectRoute, generateFileSummary);

// Route for quiz
router.get("/:id/quiz", protectRoute, generateFileQuiz);

export default router;
