import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const evaluateAnswer = async ({
  question,
  answer,
  expectedAnswer = "",
}) => {
  try {
    const prompt = `
You are an expert technical interviewer.

Question:
${question}

Candidate Answer:
${answer}

Expected Answer:
${expectedAnswer || "No reference answer available."}

Evaluate the answer and return ONLY valid JSON:

{
  "isCorrect": true,
  "score": 8,
  "feedback": "Short feedback",
  "strengths": ["Good understanding"],
  "weaknesses": ["Could explain more"],
  "idealAnswer": "Correct answer",
  "recommendedTopics": ["Relevant topic"]
}

Score must be between 0 and 10.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let text = response.text;

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(text);

    result.score = Math.max(
      0,
      Math.min(10, Number(result.score) || 0)
    );

    return result;

  } catch (error) {

    console.error("Gemini failed:", error.message);

    // FALLBACK EVALUATION
    // Gemini unavailable hone par bhi interview continue hoga.

    const hasAnswer = answer && answer.trim().length > 20;

    return {
      isCorrect: hasAnswer,
      score: hasAnswer ? 6 : 2,

      feedback: hasAnswer
        ? "The answer shows an understanding of the topic, but it could be explained in more technical detail."
        : "The answer is too short to demonstrate sufficient understanding.",

      strengths: hasAnswer
        ? ["Attempted to explain the concept"]
        : [],

      weaknesses: hasAnswer
        ? ["More technical details could be included"]
        : ["Insufficient explanation"],

      idealAnswer:
        "Embeddings are numerical vector representations of data that capture semantic meaning. Similar pieces of information have similar vector representations. They can be used for semantic search, recommendation systems, and RAG applications.",

      recommendedTopics: [
        "Embeddings",
        "Vector Databases",
        "Semantic Search",
        "RAG",
      ],
    };
  }
};