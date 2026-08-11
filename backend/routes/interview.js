
import express from "express";
import {
  startInterview,
  submitAnswer,
} from "../controllers/interviewController.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Interview API Working");
});

router.post("/", startInterview);

router.post("/answer", submitAnswer);

export default router;

