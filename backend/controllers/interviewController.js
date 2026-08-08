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
      question: `Explain ${firstDay.title}.`
    }
  });
};