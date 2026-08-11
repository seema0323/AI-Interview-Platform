
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <main className="home-page">

        <section className="hero">

          <div className="hero-content">

            <div className="hero-badge">
              ✦ AI-Powered Interview Preparation
            </div>

            <h1>
              Practice Interviews.
              <br />
              <span>Get Better.</span>
            </h1>

            <p>
              Prepare for technical interviews with personalized
              AI-generated questions, real-time evaluation, and
              detailed feedback.
            </p>

            <div className="hero-buttons">
              <Link to="/interview" className="primary-btn">
                Start AI Interview →
              </Link>

              <Link to="/dashboard" className="secondary-btn">
                View Dashboard
              </Link>
            </div>

          </div>

          <div className="hero-card">

            <div className="ai-circle">
              ✦
            </div>

            <h3>AI Interviewer</h3>

            <p>
              Analyze your answers and receive personalized
              feedback instantly.
            </p>

            <div className="mini-score">
              <span>Latest Score</span>
              <strong>8.5 / 10</strong>
            </div>

          </div>

        </section>

        <section className="features">

          <h2>Everything you need to improve</h2>

          <p className="section-description">
            A smarter way to prepare for your next technical interview.
          </p>

          <div className="feature-grid">

            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Evaluation</h3>
              <p>
                Get intelligent feedback on correctness, clarity,
                completeness and practical knowledge.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Personalized Questions</h3>
              <p>
                Questions adapt to your weak areas and previous
                interview performance.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Track Progress</h3>
              <p>
                Monitor your scores, completed missions and areas
                that need improvement.
              </p>
            </div>

          </div>

        </section>

      </main>
    </>
  );
}

export default Home;
