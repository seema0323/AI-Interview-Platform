import { useState, useEffect } from "react";
import "./Interview.css";
import "../App.css";

function Interview() {
  const [candidate, setCandidate] = useState(null);

useEffect(() => {
  const savedCandidate = localStorage.getItem("candidate");

  if (savedCandidate) {
    setCandidate(JSON.parse(savedCandidate));
  }
}, []);

  const [interview, setInterview] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Start interview
  const startInterview = async () => {
    setLoading(true);
    setFeedback(null);
    setAnswer("");
    setAnswers([]);
    setCurrentQuestion(0);

    try {
      const response = await fetch(
        "http://localhost:5000/api/interview",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
       body: JSON.stringify({
  candidateId: "CAND-016",
}),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to start interview"
        );
      }

      setInterview(data);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Move to next question
  const nextQuestion = () => {
    if (!answer.trim()) {
      alert("Please enter your answer.");
      return;
    }

    const updatedAnswers = [...answers];

    updatedAnswers[currentQuestion] = answer;

    setAnswers(updatedAnswers);
    setAnswer("");

    if (currentQuestion < 4) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  // Submit all 5 answers
  const finishInterview = async () => {
    if (!answer.trim()) {
      alert("Please enter your answer.");
      return;
    }

    const finalAnswers = [...answers];

    finalAnswers[currentQuestion] = answer;

    setAnswers(finalAnswers);
    setSubmitting(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/interview/answer",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sessionId: interview.sessionId,
            candidateId: interview.candidate.id,
            questions: interview.interview.questions,
            answers: finalAnswers,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to evaluate interview"
        );
      }

      setFeedback(data);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Header */}
      <header className="interview-header">
        <div className="brand">
          <span className="brand-icon">✦</span>
          AI Interview Pro
        </div>

        <div className="status">
          <span className="status-dot"></span>
          AI Interview
        </div>
      </header>

      <main className="interview-container">

        {/* ================= START SCREEN ================= */}
        {!interview && !feedback && (
          <section className="start-card">

            <div className="ai-icon">✦</div>

            <p className="eyebrow">
              AI TECHNICAL INTERVIEW
            </p>

            <h1>
              Test your skills.
              <br />
              <span>Think. Answer. Improve.</span>
            </h1>

            <p className="start-description">
              Take a personalized 5-question technical interview
              powered by AI. Your answers will be evaluated for
              correctness, clarity, completeness, and practical
              knowledge.
            </p>

            <div className="feature-row">

              <div className="feature">
                <span>🧠</span>

                <div>
                  <strong>AI Evaluation</strong>
                  <small>Detailed feedback</small>
                </div>
              </div>

              <div className="feature">
                <span>🎯</span>

                <div>
                  <strong>5 Questions</strong>
                  <small>Personalized interview</small>
                </div>
              </div>

              <div className="feature">
                <span>⚡</span>

                <div>
                  <strong>Instant Review</strong>
                  <small>AI generated results</small>
                </div>
              </div>

            </div>

            <button
              className="primary-btn"
              onClick={startInterview}
              disabled={loading}
            >
              {loading
                ? "Starting Interview..."
                : "Start Interview →"}
            </button>

          </section>
        )}

        {/* ================= INTERVIEW ================= */}
        {interview && !feedback && (
          <>
            <div className="candidate-bar">

              <div>
                <p className="eyebrow">
                  CANDIDATE
                </p>

         <h2>
  {candidate?.name || interview.candidate.name}
</h2>

<p>
  {candidate?.jobRole || interview.candidate.jobRole}
</p>
              </div>

              <div className="day-badge">
                DAY{" "}
                {String(interview.interview.day).padStart(2, "0")}
              </div>

            </div>

            <section className="question-card">

              {/* Question progress */}
              <div className="question-progress">

                <span>
                  QUESTION {currentQuestion + 1} OF 5
                </span>

                <div className="progress-track">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${
                        ((currentQuestion + 1) / 5) * 100
                      }%`,
                    }}
                  ></div>

                </div>

              </div>

              <div className="question-label">
                TECHNICAL QUESTION
              </div>

              <h1>
                {interview.interview.title}
              </h1>

              {/* Current question */}
              <div className="question-box">

                <span className="quote">
                  “
                </span>

                <p>
                  {
                    interview.interview.questions[
                      currentQuestion
                    ]
                  }
                </p>

              </div>

              {/* Answer */}
              <label className="answer-label">
                YOUR ANSWER
              </label>

              <textarea
                value={answer}
                onChange={(e) =>
                  setAnswer(e.target.value)
                }
                placeholder="Explain your approach, concepts, and practical examples..."
                rows="9"
              />

              <div className="answer-footer">

                <span>
                  {answer.length} characters
                </span>

                {/* Questions 1-4 */}
                {currentQuestion < 4 ? (

                  <button
                    className="primary-btn"
                    onClick={nextQuestion}
                  >
                    Next Question →
                  </button>

                ) : (

                  /* Question 5 */
                  <button
                    className="primary-btn"
                    onClick={finishInterview}
                    disabled={submitting}
                  >
                    {submitting
                      ? "Evaluating..."
                      : "Finish Interview →"}
                  </button>

                )}

              </div>

            </section>
          </>
        )}

        {/* ================= FINAL FEEDBACK ================= */}
        {feedback && (
          <section className="feedback-card">

            <div className="feedback-header">

              <div>
                <p className="eyebrow">
                  INTERVIEW COMPLETE
                </p>

                <h2>
                  AI Interview Review
                </h2>
              </div>

              <div className="score">

                <strong>
                  {feedback.score}
                </strong>

                <span>
                  /10
                </span>

              </div>

            </div>

            <div className="feedback-content">

              {/* Overall feedback */}
              <div>

                <h3>
                  💬 Overall Feedback
                </h3>

                <p>
                  {feedback.feedback}
                </p>

              </div>

              {/* Strengths */}
              {feedback.strengths?.length > 0 && (
                <div>

                  <h3>
                    ✓ Strengths
                  </h3>

                  <ul>
                    {feedback.strengths.map(
                      (item, index) => (
                        <li key={index}>
                          {item}
                        </li>
                      )
                    )}
                  </ul>

                </div>
              )}

              {/* Improvements */}
              {feedback.improvements?.length > 0 && (
                <div>

                  <h3>
                    ↗ Improvements
                  </h3>

                  <ul>
                    {feedback.improvements.map(
                      (item, index) => (
                        <li key={index}>
                          {item}
                        </li>
                      )
                    )}
                  </ul>

                </div>
              )}

            </div>

            {/* Start another interview */}
            <button
              className="primary-btn"
              onClick={() => {
                setInterview(null);
                setFeedback(null);
                setAnswers([]);
                setAnswer("");
                setCurrentQuestion(0);
              }}
            >
              Start Another Interview
            </button>

          </section>
        )}

      </main>
    </>
  );
}

export default Interview;



