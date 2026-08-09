import candidates from "../data/candidates.json" with { type: "json" };
import curriculum from "../data/curriculum.json" with { type: "json" };
import { v4 as uuidv4 } from "uuid";
import { sessions } from "../storage/sessions.js";
import { evaluateAnswer } from "../services/aiEvaluator.js";
const MAX_QUESTIONS = 5;


// =====================================================
// HELPER: CREATE QUESTION
// =====================================================

const createQuestion = (day) => {
    return {
        day: day.day,
        title: day.title,
        question: `Explain ${day.title} and describe how you would apply it in a real-world project.`,
    };
};


// =====================================================
// START INTERVIEW
// =====================================================

export const startInterview = (req, res) => {

    const { candidateId } = req.body;


    // -------------------------------------------------
    // Find Candidate
    // -------------------------------------------------

    const candidate = candidates.candidates.find(
        (c) => c.member.id === candidateId
    );


    if (!candidate) {
        return res.status(404).json({
            success: false,
            message: "Candidate not found",
        });
    }


    // -------------------------------------------------
    // Get Candidate Missions
    // -------------------------------------------------

    const candidateMissions = candidate.missions || [];


    // Remove skipped missions
    const activeMissions = candidateMissions.filter(
        (mission) => mission.skipped !== true
    );


    // -------------------------------------------------
    // Match Candidate Missions with Curriculum
    // -------------------------------------------------

    const candidateDays = activeMissions
        .map((mission) => {

            return curriculum.days.find(
                (day) => day.day === mission.day
            );

        })
        .filter(Boolean);


    // -------------------------------------------------
    // Check Questions
    // -------------------------------------------------

    if (candidateDays.length === 0) {

        return res.status(400).json({
            success: false,
            message: "No interview topics found for this candidate",
        });

    }


    // -------------------------------------------------
    // Select Questions
    // -------------------------------------------------

    const selectedDays = candidateDays.slice(
        0,
        Math.min(MAX_QUESTIONS, candidateDays.length)
    );


    // Create questions

    const questions = selectedDays.map(createQuestion);


    // -------------------------------------------------
    // Create Session
    // -------------------------------------------------

    const sessionId = uuidv4();


    sessions[sessionId] = {

        candidateId,

        currentQuestion: 1,

        questions,

        answers: [],

        score: 0,

    };


    // -------------------------------------------------
    // First Question
    // -------------------------------------------------

    const firstQuestion = questions[0];


    return res.status(200).json({

        success: true,

        sessionId,

        candidate: candidate.member,

        interview: {

            questionNumber: 1,

            totalQuestions: questions.length,

            day: firstQuestion.day,

            title: firstQuestion.title,

            question: firstQuestion.question,

        },

    });

};



// =====================================================
// SUBMIT ANSWER
// =====================================================

export const submitAnswer = async (req, res) => {

    const { sessionId, answer } = req.body;


    // -------------------------------------------------
    // Check Session ID
    // -------------------------------------------------

    if (!sessionId) {

        return res.status(400).json({
            success: false,
            message: "sessionId is required",
        });

    }


    // -------------------------------------------------
    // Check Answer
    // -------------------------------------------------

    if (!answer || answer.trim() === "") {

        return res.status(400).json({
            success: false,
            message: "Answer is required",
        });

    }


    // -------------------------------------------------
    // Find Session
    // -------------------------------------------------

    const session = sessions[sessionId];


    if (!session) {

        return res.status(404).json({
            success: false,
            message: "Interview session not found",
        });

    }


    // -------------------------------------------------
    // Current Question
    // -------------------------------------------------

    const currentQuestion =
        session.questions[session.currentQuestion - 1];


    // -------------------------------------------------
    // Save Answer
    // -------------------------------------------------

   // AI evaluates the candidate's answer
const aiResult = await evaluateAnswer({
    question: currentQuestion.question,
    answer: answer.trim(),
});

// Save answer + AI evaluation
session.answers.push({
    questionNo: session.currentQuestion,
    day: currentQuestion.day,
    title: currentQuestion.title,
    question: currentQuestion.question,
    answer: answer.trim(),

    isCorrect: aiResult.isCorrect,
    score: aiResult.score,
    feedback: aiResult.feedback,
    strengths: aiResult.strengths,
    weaknesses: aiResult.weaknesses,
    idealAnswer: aiResult.idealAnswer,
    recommendedTopics: aiResult.recommendedTopics,
});

// Add AI score instead of simply +1
session.score += aiResult.score;



    // =================================================
    // INTERVIEW FINISHED
    // =================================================

    if (
        session.currentQuestion >=
        session.questions.length
    ) {


        const totalQuestions =
            session.questions.length;


        const percentage = Math.round(
            (session.score / totalQuestions) * 100
        );


        let summary = "";

        let strengths = [];

        let gaps = [];

        let next = [];


        if (percentage >= 80) {

            summary =
                "Excellent performance. Strong understanding of the interview topics.";


            strengths = [

                "Good technical understanding",

                "Clear answers",

                "Good confidence",

            ];


            gaps = [

                "Add more real-world examples",

            ];


            next = [

                "Advanced RAG",

                "Prompt Engineering",

                "Model Context Protocol",

            ];

        }

        else if (percentage >= 50) {

            summary =
                "Good attempt. You have a basic understanding of the interview topics.";


            strengths = [

                "Basic technical understanding",

                "Attempted all questions",

            ];


            gaps = [

                "Need deeper explanations",

                "Add practical examples",

            ];


            next = [

                "Vector Databases",

                "LLM Fundamentals",

                "AI Agents",

            ];

        }

        else {

            summary =
                "You need more practice with the interview topics.";


            strengths = [

                "Attempted the interview",

            ];


            gaps = [

                "Improve technical understanding",

                "Practice explaining concepts",

                "Add real-world examples",

            ];


            next = [

                "LLM Fundamentals",

                "Embeddings",

                "Prompt Engineering",

            ];

        }



       return res.status(200).json({
    success: true,

    interviewCompleted: true,

    message: "Interview completed successfully",

    result: {
        score: session.score,

        maxScore: session.questions.length * 10,

        percentage,

        totalQuestions: session.questions.length,

        answeredQuestions: session.answers.length,

        answers: session.answers,

        summary,

        strengths,

        gaps,

        next,
    },
});

    }



    // =================================================
    // NEXT QUESTION
    // =================================================

    session.currentQuestion++;


    const nextQuestion =
        session.questions[
            session.currentQuestion - 1
        ];


    return res.status(200).json({

        success: true,

        interviewCompleted: false,

        message: "Answer submitted successfully",


        nextQuestion: {

            questionNumber:
                session.currentQuestion,

            totalQuestions:
                session.questions.length,

            day: nextQuestion.day,

            title: nextQuestion.title,

            question: nextQuestion.question,

        },

    });

};



// =====================================================
// GET RESULT
// =====================================================

export const getResult = (req, res) => {

    const { sessionId } = req.params;


    const session = sessions[sessionId];


    if (!session) {

        return res.status(404).json({

            success: false,

            message: "Interview session not found",

        });

    }


    const totalQuestions =
        session.questions.length;


    const percentage = Math.round(

        (session.score / totalQuestions) * 100

    );


    let summary = "";

    let strengths = [];

    let gaps = [];

    let next = [];


    if (percentage >= 80) {

        summary =
            "Excellent performance. You demonstrated strong technical knowledge.";


        strengths = [

            "Good Communication",

            "Strong Technical Knowledge",

            "Answered confidently",

        ];


        gaps = [

            "Add more real-world examples",

        ];


        next = [

            "Advanced RAG",

            "Agentic AI",

            "Model Context Protocol",

        ];

    }

    else if (percentage >= 50) {

        summary =
            "Good attempt. More practice will improve your interview performance.";


        strengths = [

            "Basic technical understanding",

            "Good attempt",

        ];


        gaps = [

            "Need deeper explanations",

            "Improve practical examples",

        ];


        next = [

            "Prompt Engineering",

            "Vector Databases",

            "LLM Fundamentals",

        ];

    }

    else {

        summary =
            "More preparation is recommended before attempting advanced interviews.";


        strengths = [

            "Completed the interview",

        ];


        gaps = [

            "Improve technical fundamentals",

            "Practice explaining concepts",

            "Work on practical examples",

        ];


        next = [

            "LLM Fundamentals",

            "Embeddings",

            "AI Agents",

        ];

    }


    return res.status(200).json({

        success: true,

        result: {

            totalQuestions,

            answeredQuestions:
                session.answers.length,

            score:
                session.score,

            percentage,

            summary,

            strengths,

            gaps,

            next,

            answers:
                session.answers,

        },

    });

};