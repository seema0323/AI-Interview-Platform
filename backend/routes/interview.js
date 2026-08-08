import express from "express";
import { startInterview } from "../controllers/interviewController.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Interview API Working");
});

router.post("/", startInterview);

export default router;