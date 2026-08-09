import { useLocation, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaBookOpen,
  FaCheckCircle,
  FaExclamationTriangle,
  FaLightbulb,
} from "react-icons/fa";

function Skills() {
  const location = useLocation();
  const navigate = useNavigate();

  const storedResult = localStorage.getItem("lastInterviewResult");

  const result =
    location.state?.result ||
    (storedResult ? JSON.parse(storedResult) : null);

  if (!result) {
    return (
      <div style={pageStyle}>
        <div style={emptyStyle}>
          <FaBookOpen
            size={55}
            color="#F59E0B"
          />

          <h1>Skill Improvement</h1>

          <p>
            Complete an interview first to get
            personalized skill recommendations.
          </p>

          <button
            onClick={() => navigate("/interview")}
            style={buttonStyle}
          >
            Start Interview
          </button>
        </div>
      </div>
    );
  }

  // -----------------------------
  // Collect weaknesses
  // -----------------------------

  const weaknesses = [];

  (result.answers || []).forEach((answer) => {
    if (answer.weaknesses) {
      answer.weaknesses.forEach((item) => {
        if (!weaknesses.includes(item)) {
          weaknesses.push(item);
        }
      });
    }
  });

  // -----------------------------
  // Recommended topics
  // -----------------------------

  const recommendedTopics = [];

  (result.next || []).forEach((item) => {
    if (!recommendedTopics.includes(item)) {
      recommendedTopics.push(item);
    }
  });

  (result.answers || []).forEach((answer) => {
    if (answer.recommendedTopics) {
      answer.recommendedTopics.forEach((topic) => {
        if (!recommendedTopics.includes(topic)) {
          recommendedTopics.push(topic);
        }
      });
    }
  });

  // -----------------------------
  // Strengths
  // -----------------------------

  const strengths = result.strengths || [];

  const percentage = result.percentage || 0;

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>

        {/* BACK BUTTON */}

        <button
          onClick={() => navigate("/")}
          style={backButton}
        >
          <FaArrowLeft />
          Home
        </button>

        {/* HEADER */}

        <div style={headerStyle}>
          <FaBookOpen
            size={45}
            color="#F59E0B"
          />

          <h1>Skill Improvement</h1>

          <p>
            Improve your skills using AI-generated
            feedback from your interview.
          </p>
        </div>

        {/* PERFORMANCE */}

        <div style={performanceCard}>
          <div>
            <h2>Your Current Performance</h2>

            <p>
              Based on your latest AI interview
            </p>
          </div>

          <div style={scoreStyle}>
            {percentage}%
          </div>
        </div>

        {/* SKILL AREAS */}

        <h2 style={headingStyle}>
          📚 Areas You Should Improve
        </h2>

        {weaknesses.length > 0 ? (
          <div style={gridStyle}>
            {weaknesses.map((item, index) => (
              <div
                key={index}
                style={skillCardStyle}
              >
                <FaExclamationTriangle
                  size={30}
                  color="#EF4444"
                />

                <h3>{item}</h3>

                <p>
                  Practice this area to improve
                  your interview performance.
                </p>

                <div style={progressBackground}>
                  <div
                    style={{
                      width: "40%",
                      height: "100%",
                      background: "#EF4444",
                      borderRadius: "20px",
                    }}
                  />
                </div>

                <small style={{ color: "#94A3B8" }}>
                  Needs Practice
                </small>
              </div>
            ))}
          </div>
        ) : (
          <div style={sectionStyle}>
            <FaCheckCircle
              color="#22C55E"
              size={30}
            />

            <p>
              Great! No major weaknesses were
              identified in your interview.
            </p>
          </div>
        )}

        {/* RECOMMENDED TOPICS */}

        <h2 style={headingStyle}>
          🚀 Recommended Topics
        </h2>

        <div style={sectionStyle}>
          {recommendedTopics.length > 0 ? (
            <div style={topicContainer}>
              {recommendedTopics.map(
                (topic, index) => (
                  <div
                    key={index}
                    style={topicStyle}
                  >
                    <FaBookOpen />
                    {topic}
                  </div>
                )
              )}
            </div>
          ) : (
            <p style={textStyle}>
              No recommended topics available.
            </p>
          )}
        </div>

        {/* STRENGTHS */}

        <h2 style={headingStyle}>
          💪 Your Strong Areas
        </h2>

        <div style={sectionStyle}>
          {strengths.length > 0 ? (
            strengths.map((item, index) => (
              <div
                key={index}
                style={strengthStyle}
              >
                <FaCheckCircle color="#22C55E" />
                <span>{item}</span>
              </div>
            ))
          ) : (
            <p style={textStyle}>
              Complete more interviews to identify
              your strongest skills.
            </p>
          )}
        </div>

        {/* IMPROVEMENT PLAN */}

        <h2 style={headingStyle}>
          <FaLightbulb color="#F59E0B" /> AI Improvement Plan
        </h2>

        <div style={sectionStyle}>
          <div style={planItem}>
            <span>1</span>
            <p>
              Review the recommended topics regularly.
            </p>
          </div>

          <div style={planItem}>
            <span>2</span>
            <p>
              Practice questions related to your
              weak areas.
            </p>
          </div>

          <div style={planItem}>
            <span>3</span>
            <p>
              Take another AI interview and compare
              your performance.
            </p>
          </div>
        </div>

        {/* BUTTON */}

        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button
            onClick={() => navigate("/interview")}
            style={buttonStyle}
          >
            Practice Again →
          </button>
        </div>

      </div>
    </div>
  );
}

/* =========================
   STYLES
========================= */

const pageStyle = {
  minHeight: "100vh",
  background: "#0F172A",
  color: "white",
  padding: "50px 25px",
};

const containerStyle = {
  maxWidth: "1100px",
  margin: "auto",
};

const headerStyle = {
  textAlign: "center",
  marginTop: "40px",
  marginBottom: "45px",
};

const emptyStyle = {
  minHeight: "80vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
};

const backButton = {
  background: "#F59E0B",
  color: "#111827",
  border: "none",
  padding: "11px 20px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

const performanceCard = {
  background: "#1E293B",
  padding: "30px",
  borderRadius: "20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "20px",
  flexWrap: "wrap",
};

const scoreStyle = {
  fontSize: "45px",
  fontWeight: "bold",
  color: "#F59E0B",
};

const headingStyle = {
  marginTop: "40px",
  marginBottom: "20px",
  color: "#F59E0B",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit,minmax(250px,1fr))",
  gap: "20px",
};

const skillCardStyle = {
  background: "#1E293B",
  padding: "25px",
  borderRadius: "18px",
};

const progressBackground = {
  height: "8px",
  background: "#334155",
  borderRadius: "20px",
  overflow: "hidden",
  marginTop: "20px",
  marginBottom: "8px",
};

const sectionStyle = {
  background: "#1E293B",
  padding: "28px",
  borderRadius: "20px",
};

const topicContainer = {
  display: "flex",
  flexWrap: "wrap",
  gap: "15px",
};

const topicStyle = {
  background: "#334155",
  color: "#F8FAFC",
  padding: "12px 18px",
  borderRadius: "25px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

const strengthStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  color: "#CBD5E1",
  marginBottom: "15px",
};

const textStyle = {
  color: "#CBD5E1",
  lineHeight: "1.7",
};

const planItem = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
  color: "#CBD5E1",
};

const buttonStyle = {
  background: "#F59E0B",
  color: "#111827",
  border: "none",
  padding: "15px 28px",
  borderRadius: "12px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "16px",
};

export default Skills;