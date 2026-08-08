
import dotenv from "dotenv";
dotenv.config();
import candidates from "../data/candidates.json" with { type: "json" };
import curriculum from "../data/curriculum.json" with { type: "json" };
import { v4 as uuidv4 } from "uuid";
import OpenAI from "openai";
import questions from "../data/questions.json" with { type: "json" };

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

// Start Interview
// Start Interview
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

  // Find a weak topic:
  // 1. Failed mission
  // 2. Or mission requiring more than 2 attempts
  const weakMission = candidate.missions.find(
    (mission) =>
      mission.passed === false ||
      (mission.attempts && mission.attempts > 2)
  );

  let selectedDay;

  if (weakMission) {
    selectedDay = curriculum.days.find(
      (day) => day.day === weakMission.day
    );
  }

  // Fallback if no weak mission is found
  if (!selectedDay) {
    selectedDay = curriculum.days[0];
  }
  const dayQuestions = questions[String(selectedDay.day)];

if (!dayQuestions || dayQuestions.length === 0) {
  return res.status(500).json({
    success: false,
    message: "No questions available for this topic.",
  });
}

const randomQuestion =
  dayQuestions[Math.floor(Math.random() * dayQuestions.length)];

  res.status(200).json({
    success: true,
    sessionId,
    candidate: candidate.member,
    interview: {
      day: selectedDay.day,
      title: selectedDay.title,
      question: randomQuestion,
    },
  });
};

// AI Answer Evaluation
export const submitAnswer = async (req, res) => {
  const {
    sessionId,
    candidateId,
    question,
    answer,
  } = req.body;

  if (!sessionId || !candidateId || !question || !answer) {
    return res.status(400).json({
      success: false,
      message:
        "Session ID, candidate ID, question and answer are required.",
    });
  }

  try {
    const completion = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,

      response_format: {
        type: "json_object",
      },

      messages: [
        {
          role: "system",
          content: `
You are an AI technical interviewer.

Evaluate the candidate's answer to the interview question.

Return ONLY valid JSON in exactly this format:

{
  "score": 0,
  "feedback": "",
  "strengths": [],
  "improvements": []
}

Score the answer from 0 to 10.

Evaluate the answer based on:

1. Technical correctness
2. Understanding of the concept
3. Completeness
4. Clarity
5. Practical knowledge

Do not give a high score simply because the answer is long.
          `,
        },

        {
          role: "user",
          content: `
Interview Question:
${question}

Candidate Answer:
${answer}
          `,
        },
      ],
    });

    const result = JSON.parse(
      completion.choices[0].message.content
    );

    res.status(200).json({
      success: true,
      sessionId,
      candidateId,
      score: result.score,
      feedback: result.feedback,
      strengths: result.strengths,
      improvements: result.improvements,
    });

  } catch (error) {
    console.error("AI evaluation error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to evaluate answer with AI.",
    });
  }
};