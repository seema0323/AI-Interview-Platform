import { useLocation, useNavigate } from "react-router-dom";
import { FaChartLine, FaCheckCircle, FaArrowLeft } from "react-icons/fa";

function Analytics() {
  const location = useLocation();
  const navigate = useNavigate();

  const storedResult = localStorage.getItem("lastInterviewResult");

    const result =
    location.state?.result ||
    (storedResult ? JSON.parse(storedResult) : null);

  if (!result) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0F172A",
          color: "white",
          textAlign: "center",
          paddingTop: "120px",
        }}
      >
        <h1>No Analytics Available</h1>

        <p style={{ color: "#94A3B8" }}>
          Please complete an interview first.
        </p>

        <button
          onClick={() => navigate("/interview")}
          style={buttonStyle}
        >
          Start Interview
        </button>
      </div>
    );
  }

  const answers = result.answers || [];

  const score = result.score || 0;
  const percentage = result.percentage || 0;

  const totalQuestions =
    result.totalQuestions || answers.length;

  const answeredQuestions =
    result.answeredQuestions || answers.length;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0F172A",
        color: "white",
        padding: "60px 30px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "auto" }}>

        <button
          onClick={() => navigate("/")}
          style={backButton}
        >
          <FaArrowLeft /> Home
        </button>

        <h1 style={{ color: "#F59E0B", marginTop: "30px" }}>
          Performance Analytics
        </h1>

        <p style={{ color: "#CBD5E1" }}>
          Your performance based on the completed AI interview.
        </p>

        {/* SCORE CARDS */}

        <div style={gridStyle}>

          <Card
            title="Overall Score"
            value={`${score}/${result.maxScore || totalQuestions * 10}`}
          />

          <Card
            title="Performance"
            value={`${percentage}%`}
          />

          <Card
            title="Questions"
            value={totalQuestions}
          />

          <Card
            title="Answered"
            value={answeredQuestions}
          />

        </div>

        {/* PERFORMANCE BAR */}

        <div style={sectionStyle}>

          <h2>
            <FaChartLine /> Overall Performance
          </h2>

          <div
            style={{
              background: "#334155",
              height: "18px",
              borderRadius: "20px",
              overflow: "hidden",
              marginTop: "20px",
            }}
          >
            <div
              style={{
                width: `${percentage}%`,
                height: "100%",
                background:
                  percentage >= 80
                    ? "#22C55E"
                    : percentage >= 50
                    ? "#F59E0B"
                    : "#EF4444",
              }}
            />
          </div>

          <h2
            style={{
              textAlign: "center",
              marginTop: "15px",
              color: "#F59E0B",
            }}
          >
            {percentage}% Performance
          </h2>

        </div>

        {/* STRENGTHS + GAPS */}

        <div style={twoColumn}>

          <div style={sectionStyle}>
            <h2 style={{ color: "#22C55E" }}>
              💪 Strengths
            </h2>

            {(result.strengths || []).map((item, index) => (
              <p key={index} style={listStyle}>
                <FaCheckCircle /> {item}
              </p>
            ))}
          </div>

          <div style={sectionStyle}>
            <h2 style={{ color: "#EF4444" }}>
              📚 Areas to Improve
            </h2>

            {(result.gaps || []).map((item, index) => (
              <p key={index} style={listStyle}>
                • {item}
              </p>
            ))}
          </div>

        </div>

        {/* QUESTION PERFORMANCE */}

        <div style={sectionStyle}>

          <h2 style={{ color: "#F59E0B" }}>
            Question Performance
          </h2>

          {answers.map((item, index) => (

            <div
              key={index}
              style={{
                background: "#0F172A",
                padding: "20px",
                borderRadius: "12px",
                marginTop: "15px",
              }}
            >

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "20px",
                }}
              >

                <strong>
                  Question {item.questionNo || index + 1}
                </strong>

                <span style={{ color: "#F59E0B" }}>
                  {item.score || 0}/10
                </span>

              </div>

              <p style={{ color: "#94A3B8" }}>
                {item.title}
              </p>

              <p style={{ color: "#CBD5E1" }}>
                {item.feedback ||
                  "No feedback available."}
              </p>

            </div>

          ))}

        </div>

        {/* NEXT TOPICS */}

        <div style={sectionStyle}>

          <h2 style={{ color: "#F59E0B" }}>
            🚀 Recommended Topics
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >

            {(result.next || []).map((topic, index) => (
              <span
                key={index}
                style={{
                  background: "#F59E0B",
                  color: "#111827",
                  padding: "10px 18px",
                  borderRadius: "20px",
                  fontWeight: "bold",
                }}
              >
                {topic}
              </span>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div
      style={{
        background: "#1E293B",
        padding: "25px",
        borderRadius: "18px",
        textAlign: "center",
      }}
    >
      <h3 style={{ color: "#CBD5E1" }}>
        {title}
      </h3>

      <h2 style={{ color: "#F59E0B", fontSize: "30px" }}>
        {value}
      </h2>
    </div>
  );
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit,minmax(200px,1fr))",
  gap: "20px",
  marginTop: "35px",
};

const twoColumn = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit,minmax(300px,1fr))",
  gap: "25px",
};

const sectionStyle = {
  background: "#1E293B",
  padding: "30px",
  borderRadius: "20px",
  marginTop: "25px",
};

const listStyle = {
  color: "#CBD5E1",
  lineHeight: "1.8",
};

const buttonStyle = {
  background: "#F59E0B",
  color: "#111827",
  border: "none",
  padding: "12px 22px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const backButton = {
  ...buttonStyle,
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

export default Analytics;