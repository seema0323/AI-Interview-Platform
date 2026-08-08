
import { useState } from "react";

function Interview() {
  const [interview, setInterview] = useState(null);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const startInterview = async () => {
    setLoading(true);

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
        throw new Error(data.message || "Failed to start interview");
      }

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
            candidateId: interview.candidate.id,
            question: interview.interview.question,
            answer: answer,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit answer");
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
    <div style={{ padding: "40px" }}>
      <h1>AI Interview</h1>

      {!interview ? (
        <button onClick={startInterview} disabled={loading}>
          {loading ? "Starting..." : "Start Interview"}
        </button>
      ) : (
        <div>
          <h2>{interview.candidate.name}</h2>

          <p>
            <strong>Role:</strong>{" "}
            {interview.candidate.jobRole}
          </p>

          <p>
            <strong>Day:</strong>{" "}
            {interview.interview.day}
          </p>

          <h3>{interview.interview.title}</h3>

          <p>{interview.interview.question}</p>

          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer here..."
            rows="8"
            cols="60"
          />

          <br />
          <br />

          <button onClick={submitAnswer} disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Answer"}
          </button>

          {feedback && (
            <div style={{ marginTop: "30px" }}>
              <h2>Feedback</h2>

              <pre>
                {JSON.stringify(feedback, null, 2)}
              </pre>
            </div>
          )}

          <p>
            <strong>Session ID:</strong>{" "}
            {interview.sessionId}
          </p>
        </div>
      )}
    </div>
  );
}

export default Interview;

