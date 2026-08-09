import express from "express";
import {
  startInterview,
  submitAnswer,
  getResult,
} from "../controllers/interviewController.js";

const router = express.Router();

router.post("/start", startInterview);
router.post("/answer", submitAnswer);
router.get("/result/:sessionId", getResult);

export default router;