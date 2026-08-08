
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Dashboard.css";

function Dashboard() {
  const savedCandidate = localStorage.getItem("candidate");

  const candidate = savedCandidate
    ? JSON.parse(savedCandidate)
    : {
        name: "Candidate",
        email: "",
        jobRole: "Software Engineer",
      };

  return (
    <>
      <Navbar />

      <main className="dashboard-page">
        <div className="dashboard-container">

          {/* Welcome Section */}
          <section className="dashboard-welcome">
            <div>
              <p className="dashboard-label">
                AI INTERVIEW PLATFORM
              </p>

              <h1>
                Welcome back, {candidate.name} 👋
              </h1>

              <p>
                Continue your interview preparation and improve
                your technical skills.
              </p>
            </div>

            <div className="dashboard-avatar">
              {candidate.name
                .split(" ")
                .map((word) => word[0])
                .join("")
                .toUpperCase()}
            </div>
          </section>

          {/* Stats */}
          <section className="dashboard-stats">

            <div className="stat-card">
              <span>🎯</span>
              <div>
                <strong>8.0</strong>
                <p>Average Score</p>
              </div>
            </div>

            <div className="stat-card">
              <span>💬</span>
              <div>
                <strong>3</strong>
                <p>Interviews Completed</p>
              </div>
            </div>

            <div className="stat-card">
              <span>🔥</span>
              <div>
                <strong>5</strong>
                <p>Day Streak</p>
              </div>
            </div>

          </section>

          {/* Main Dashboard */}
          <section className="dashboard-grid">

            {/* Start Interview */}
            <div className="dashboard-card interview-card">

              <div className="card-icon">
                🎤
              </div>

              <h2>Ready for your next interview?</h2>

              <p>
                Practice with our AI interviewer. You'll receive
                technical questions based on your learning progress
                and weak topics.
              </p>

              <Link to="/interview">
                <button className="dashboard-primary-btn">
                  Start Interview →
                </button>
              </Link>

            </div>

            {/* Profile */}
            <div className="dashboard-card">

              <div className="card-icon">
                👤
              </div>

              <h2>Your Profile</h2>

              <div className="dashboard-info">
                <span>Name</span>
                <strong>{candidate.name}</strong>
              </div>

              <div className="dashboard-info">
                <span>Email</span>
                <strong>{candidate.email}</strong>
              </div>

              <div className="dashboard-info">
                <span>Role</span>
                <strong>{candidate.jobRole}</strong>
              </div>

              <Link to="/profile">
                <button className="dashboard-secondary-btn">
                  View Profile
                </button>
              </Link>

            </div>

          </section>

          {/* Recent Activity */}
          <section className="dashboard-card recent-card">

            <h2>Recent Activity</h2>

            <div className="dashboard-activity">
              <div className="activity-check">✓</div>

              <div>
                <strong>Interview Completed</strong>
                <p>
                  VS Code & Python Environment Setup
                </p>
              </div>

              <span>Today</span>
            </div>

            <div className="dashboard-activity">
              <div className="activity-check">✓</div>

              <div>
                <strong>Topic Completed</strong>
                <p>
                  Embeddings Explained
                </p>
              </div>

              <span>Yesterday</span>
            </div>

          </section>

        </div>
      </main>
    </>
  );
}

export default Dashboard;



