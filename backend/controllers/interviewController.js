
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

  // Find candidate's weak topic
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

  // Fallback
  if (!selectedDay) {
    selectedDay = curriculum.days[0];
  }

  // Get questions for selected day
  const dayQuestions = questions[String(selectedDay.day)];

  if (!dayQuestions || dayQuestions.length < 5) {
    return res.status(500).json({
      success: false,
      message: "At least 5 questions are required for this topic.",
    });
  }

  // Shuffle questions
  const shuffledQuestions = [...dayQuestions].sort(
    () => Math.random() - 0.5
  );

  // Select 5 questions
  const selectedQuestions = shuffledQuestions.slice(0, 5);

  res.status(200).json({
    success: true,
    sessionId,

    candidate: candidate.member,

    interview: {
      day: selectedDay.day,
      title: selectedDay.title,
      questions: selectedQuestions,
    },
  });
};

// AI Answer Evaluation - Evaluate all 5 answers
export const submitAnswer = async (req, res) => {
  const {
    sessionId,
    candidateId,
    questions,
    answers,
  } = req.body;

  // Validate request
  if (
    !sessionId ||
    !candidateId ||
    !Array.isArray(questions) ||
    !Array.isArray(answers) ||
    questions.length !== 5 ||
    answers.length !== 5
  ) {
    return res.status(400).json({
      success: false,
      message:
        "Session ID, candidate ID, 5 questions and 5 answers are required.",
    });
  }

  try {
    const evaluations = [];

    // Evaluate each question and answer
    for (let i = 0; i < questions.length; i++) {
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

Evaluate based on:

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
${questions[i]}

Candidate Answer:
${answers[i]}
`,
          },
        ],
      });

      const result = JSON.parse(
        completion.choices[0].message.content
      );

      evaluations.push({
        question: questions[i],
        answer: answers[i],
        score: result.score,
        feedback: result.feedback,
        strengths: result.strengths,
        improvements: result.improvements,
      });
    }

    // Calculate total score
    const totalScore = evaluations.reduce(
      (sum, evaluation) => sum + Number(evaluation.score),
      0
    );

    // Average score out of 10
    const averageScore = totalScore / evaluations.length;

    // Combine strengths
    const strengths = evaluations.flatMap(
      (evaluation) => evaluation.strengths || []
    );

    // Combine improvements
    const improvements = evaluations.flatMap(
      (evaluation) => evaluation.improvements || []
    );

    // Overall feedback
    const overallFeedback =
      `You completed all 5 interview questions. ` +
      `Your average score is ${averageScore.toFixed(1)}/10. ` +
      `Review the strengths and improvements below to improve your technical performance.`;

    res.status(200).json({
      success: true,
      sessionId,
      candidateId,

      score: Number(averageScore.toFixed(1)),

      feedback: overallFeedback,

      strengths,
      improvements,

      evaluations,
    });

  } catch (error) {
    console.error("AI evaluation error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to evaluate interview with AI.",
    });
  }
};

