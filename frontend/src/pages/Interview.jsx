import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaRobot,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

import { Toaster, toast } from "react-hot-toast";
import Footer from "../components/Footer";
function Interview() {
  const navigate = useNavigate();

  const [question, setQuestion] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const [questionNumber, setQuestionNumber] = useState(1);
  const [totalQuestions, setTotalQuestions] = useState(5);

  const [timeLeft, setTimeLeft] = useState(300);

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!question) return;

    if (timeLeft <= 0) {
      alert("Time Up!");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [question, timeLeft]);

  const formatTime = () => {
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;

    return `${min}:${sec.toString().padStart(2, "0")}`;
  };

  // Start Interview  
  const startInterview = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/interview/start",
        {
          candidateId: "CAND-001",
        }
      );

      setSessionId(response.data.sessionId);

      setQuestion(response.data.interview.question);

      setQuestionNumber(1);

      setTotalQuestions(
        response.data.interview.totalQuestions
      );

      setTimeLeft(300);
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to start interview"
      );
    } finally {
      setLoading(false);
    }
  };

  // Submit Answer
  const submitAnswer = async () => {
    console.log("Submit button clicked");
    console.log("Answer:", answer);
    console.log("Session ID:", sessionId);

    if (!answer.trim()) {
      toast.error("Please enter your answer");
      return;
    }

    if (!sessionId) {
      toast.error("Session ID missing. Please restart the interview.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await axios.post(
        "http://localhost:5000/api/interview/answer",
        {
          sessionId: sessionId,
          answer: answer.trim(),
        }
      );

      console.log("Backend response:", response.data);

      if (response.data.interviewCompleted) {
        toast.success("Interview Completed!");

        const result = response.data.result;

        // Save latest interview result
        localStorage.setItem(
          "lastInterviewResult",
          JSON.stringify(result)
        );

        console.log(
          "RESULT SAVED:",
          localStorage.getItem("lastInterviewResult")
        );

        navigate("/result", {
          state: {
            result: result,
          },
        });

        return;
      }

      if (!response.data.nextQuestion) {
        toast.error("Next question was not received from server.");
        console.log("Invalid response:", response.data);
        return;
      }

      setQuestion(response.data.nextQuestion.question);

      setQuestionNumber(
        response.data.nextQuestion.questionNumber
      );

      setTotalQuestions(
        response.data.nextQuestion.totalQuestions
      );

      setAnswer("");

      setTimeLeft(300);

      toast.success("Answer submitted!");
    } catch (error) {
      console.error("SUBMIT ERROR:", error);

      console.log("Status:", error.response?.status);
      console.log("Data:", error.response?.data);

      toast.error(
        error.response?.data?.message ||
        "Failed to submit answer"
      );
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <>
      <Toaster position="top-right" />
      <div
        style={{
          minHeight: "100vh",
          background: "#0F172A",
          color: "white",
          padding: "50px",
        }}
      >
        {!question ? (
          <div
            style={{
              maxWidth: "700px",
              margin: "80px auto",
              background: "#1E293B",
              padding: "50px",
              borderRadius: "20px",
              textAlign: "center",
              boxShadow: "0 0 30px rgba(0,0,0,.3)",
            }}
          >
            <FaRobot
              size={90}
              color="#F59E0B"
              style={{ marginBottom: "25px" }}
            />

            <h1 style={{ marginBottom: "15px" }}>
              AI Technical Interview
            </h1>

            <p
              style={{
                color: "#CBD5E1",
                lineHeight: "28px",
                marginBottom: "35px",
              }}
            >
              Practice technical interview questions generated from your
              curriculum and receive instant AI feedback.
            </p>

            <button
              onClick={startInterview}
              disabled={loading}
              style={{
                background: "#F59E0B",
                color: "#111827",
                border: "none",
                padding: "18px 35px",
                borderRadius: "12px",
                fontWeight: "bold",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              {loading ? "Starting..." : "Start Interview"}
            </button>
          </div>
        ) : (
          <div
            style={{
              maxWidth: "900px",
              margin: "auto",
            }}
          >
            <h1
              style={{
                textAlign: "center",
                marginBottom: "30px",
              }}
            >
              AI Interview Session
            </h1>

            {/* Progress */}
            <div style={{ marginBottom: "25px" }}>
              <p style={{ marginBottom: "10px" }}>
                Question {questionNumber} / {totalQuestions}
              </p>

              <div
                style={{
                  width: "100%",
                  height: "12px",
                  background: "#374151",
                  borderRadius: "20px",
                }}
              >
                <div
                  style={{
                    width: `${(questionNumber / totalQuestions) * 100
                      }%`,
                    height: "100%",
                    background: "#F59E0B",
                    borderRadius: "20px",
                  }}
                ></div>
              </div>
            </div>

            {/* Timer */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px",
                color: "#F59E0B",
                fontWeight: "bold",
                fontSize: "18px",
              }}
            >
              <FaClock />

              {formatTime()}
            </div>

            {/* AI Card */}
            <div
              style={{
                background: "#1E293B",
                borderRadius: "18px",
                padding: "30px",
                marginBottom: "25px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                  marginBottom: "20px",
                }}
              >
                <FaRobot
                  size={40}
                  color="#F59E0B"
                />

                <div>
                  <h3 style={{ margin: 0 }}>
                    AI Interviewer
                  </h3>

                  <small
                    style={{
                      color: "#CBD5E1",
                    }}
                  >
                    Technical Interview
                  </small>
                </div>
              </div>

              <h2
                style={{
                  color: "#F59E0B",
                  marginBottom: "15px",
                }}
              >
                Interview Question
              </h2>

              <p
                style={{
                  lineHeight: "30px",
                  color: "#E5E7EB",
                }}
              >
                {question}
              </p>
            </div>

            {/* Answer */}
            <textarea
              rows={8}
              value={answer}
              onChange={(e) =>
                setAnswer(e.target.value)
              }
              placeholder="Write your answer here..."
              style={{
                width: "100%",
                background: "#1E293B",
                color: "white",
                border: "1px solid #374151",
                borderRadius: "15px",
                padding: "20px",
                fontSize: "17px",
                outline: "none",
                resize: "none",
              }}
            />

            <button
              onClick={submitAnswer}
              disabled={submitting}
              style={{
                marginTop: "25px",
                width: "100%",

                background: submitting
                  ? "#64748B"
                  : "#F59E0B",

                color: "#111827",
                border: "none",
                padding: "18px",
                borderRadius: "12px",

                cursor: submitting
                  ? "not-allowed"
                  : "pointer",

                fontWeight: "bold",
                fontSize: "18px",

                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <FaPaperPlane />

              {submitting
                ? "AI is analyzing..."
                : "Submit Answer"}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default Interview;