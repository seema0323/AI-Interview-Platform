
import candidates from "../data/candidates.json" with { type: "json" };
import curriculum from "../data/curriculum.json" with { type: "json" };
import { v4 as uuidv4 } from "uuid";

export const startInterview = (req, res) => {
  const { candidateId } = req.body;

  const candidate = candidates.candidates.find(
    (c) => c.member.id === candidateId
  );

  if (!candidate) {
    return res.status(404).json({
      success: false,
      message: "Candidate not found",
    });
  }

  const sessionId = uuidv4();

  const firstDay = curriculum.days[0];

  res.status(200).json({
    success: true,
    sessionId,
    candidate: candidate.member,
    interview: {
      day: firstDay.day,
      title: firstDay.title,
      question: `Explain ${firstDay.title}.`,
    },
  });
};

export const submitAnswer = (req, res) => {
  const {
    sessionId,
    candidateId,
    question,
    answer,
  } = req.body;

  if (!sessionId || !candidateId || !question || !answer) {
    return res.status(400).json({
      success: false,
      message: "Session ID, candidate ID, question and answer are required.",
    });
  }

  // Temporary evaluation.
  // We will replace this with actual AI evaluation later.
  const score = answer.trim().length >= 50 ? 8 : 5;

  const feedback =
    score === 8
      ? "Good answer. You provided enough explanation to demonstrate basic understanding."
      : "Your answer is too short. Try explaining the concept in more detail and include examples.";

  res.status(200).json({
    success: true,
    sessionId,
    candidateId,
    score,
    feedback,
  });
};

