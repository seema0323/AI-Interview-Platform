
import { useState } from "react";
import "./Interview.css";
import "../App.css";

function Interview() {
  const [interview, setInterview] = useState(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const startInterview = async () => {
    setLoading(true);
    setFeedback(null);

    try {
      // Get logged-in candidate from localStorage
      const savedCandidate = localStorage.getItem("candidate");

      if (!savedCandidate) {
        alert("Please login first.");
        setLoading(false);
        return;
      }

      const candidate = JSON.parse(savedCandidate);

      const response = await fetch(
        "http://localhost:5000/api/interview",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            candidateId: "CAND-016",
            userName: candidate.name,
            userEmail: candidate.email,
            userRole: candidate.jobRole,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to start interview"
        );
      }

      // Replace backend's Isabella with logged-in user
      data.candidate = {
        ...data.candidate,
        name: candidate.name,
        email: candidate.email,
        jobRole: candidate.jobRole,
      };

      setInterview(data);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) {
      alert("Please enter your answer.");
      return;
    }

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

            // Keep backend-compatible ID
            candidateId: "CAND-016",

            question: interview.interview.question,
            answer: answer,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to submit answer"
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
          AI Interview Active
        </div>
      </header>

      <main className="interview-container">

        {!interview ? (
          /* Start Screen */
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
              Take a personalized technical interview powered by AI.
              Your answers will be evaluated for correctness, clarity,
              completeness, and practical knowledge.
            </p>

            <div className="feature-row">

              <div className="feature">
                <span>🧠</span>
                <div>
                  <strong>AI Evaluation</strong>
                  <small>Instant feedback</small>
                </div>
              </div>

              <div className="feature">
                <span>🎯</span>
                <div>
                  <strong>Personalized</strong>
                  <small>Based on your skills</small>
                </div>
              </div>

              <div className="feature">
                <span>⚡</span>
                <div>
                  <strong>Real-time</strong>
                  <small>Fast evaluation</small>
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
        ) : (

          /* Interview Screen */
          <>

            <div className="candidate-bar">

              <div>
                <p className="eyebrow">
                  CANDIDATE
                </p>

                <h2>
                  {interview.candidate.name}
                </h2>

                <p>
                  {interview.candidate.jobRole}
                </p>
              </div>

              <div className="day-badge">
                DAY{" "}
                {String(interview.interview.day).padStart(2, "0")}
              </div>

            </div>

            <section className="question-card">

              <div className="question-label">
                TECHNICAL QUESTION
              </div>

              <h1>
                {interview.interview.title}
              </h1>

              <div className="question-box">
                <span className="quote">“</span>

                <p>
                  {interview.interview.question}
                </p>
              </div>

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

                <button
                  className="primary-btn"
                  onClick={submitAnswer}
                  disabled={submitting}
                >
                  {submitting
                    ? "Evaluating..."
                    : "Submit Answer →"}
                </button>

              </div>

            </section>

            {feedback && (
              <section className="feedback-card">

                <div className="feedback-header">

                  <div>
                    <p className="eyebrow">
                      AI EVALUATION
                    </p>

                    <h2>
                      Interview Feedback
                    </h2>
                  </div>

                  <div className="score">
                    <strong>
                      {feedback.score}
                    </strong>

                    <span>/10</span>
                  </div>

                </div>

                <div className="feedback-content">

                  <div>
                    <h3>💬 Feedback</h3>

                    <p>
                      {feedback.feedback}
                    </p>
                  </div>

                  {feedback.strengths?.length > 0 && (
                    <div>
                      <h3>✓ Strengths</h3>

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

                  {feedback.improvements?.length > 0 && (
                    <div>
                      <h3>↗ Improvements</h3>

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

              </section>
            )}

          </>
        )}

      </main>
    </>
  );
}

export default Interview;





