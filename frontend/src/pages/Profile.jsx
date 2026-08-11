
import { useState } from "react";
import Navbar from "../components/Navbar";
import "./Profile.css";

function Profile() {
const [candidate] = useState(() => {
  const savedCandidate = localStorage.getItem("candidate");

  if (savedCandidate) {
    return JSON.parse(savedCandidate);
  }

  return {
    name: "Guest",
    email: "",
    jobRole: "Software Engineer",
  };
});

  // Get initials for avatar
  const initials = candidate.name
    ? candidate.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : "GU";

  return (
    <>
      <main className="profile-page">
        <div className="profile-container">

          {/* PROFILE HEADER */}
          <div className="profile-top">

            <div className="profile-avatar">
                {candidate.name
                 .split(" ")
                 .map((word) => word[0])
                 .join("")
                 .toUpperCase()}
            </div>

            <div>
              <h1>{candidate.name}</h1>

              <p>{candidate.jobRole}</p>

              <span className="profile-status">
                ● Active Candidate
              </span>
            </div>

            <button className="edit-profile-btn">
              Edit Profile
            </button>

          </div>

          {/* INFORMATION + PERFORMANCE */}
          <div className="profile-grid">

            {/* PERSONAL INFORMATION */}
            <div className="profile-card">

              <h2>Personal Information</h2>

              <div className="info-row">
                <span>Name</span>
                <strong>{candidate.name}</strong>
              </div>

              <div className="info-row">
                <span>Email</span>
                <strong>{candidate.email}</strong>
              </div>

              <div className="info-row">
                <span>Role</span>
                <strong>{candidate.jobRole}</strong>
              </div>

              <div className="info-row">
                <span>Candidate ID</span>
                <strong>
                  {candidate.id || "LOCAL-USER"}
                </strong>
              </div>

            </div>

            {/* PERFORMANCE */}
            <div className="profile-card">

              <h2>Interview Performance</h2>

              <div className="performance-score">
                <strong>8.0</strong>
                <span>/ 10</span>
              </div>

              <p className="performance-label">
                Average Interview Score
              </p>

              <div className="profile-progress">
                <div></div>
              </div>

              <p className="performance-message">
                You're performing well. Keep improving your weak
                topics.
              </p>

            </div>

          </div>

          {/* RECENT ACTIVITY */}
          <div className="profile-card activity-card">

            <h2>Recent Activity</h2>

            <div className="activity">

              <div className="activity-icon">
                ✓
              </div>

              <div>
                <strong>Completed AI Interview</strong>

                <p>
                  VS Code & Python Environment Setup
                </p>
              </div>

              <span>Today</span>

            </div>

            <div className="activity">

              <div className="activity-icon">
                ✓
              </div>

              <div>
                <strong>Completed Mission</strong>

                <p>
                  Embeddings Explained
                </p>
              </div>

              <span>Yesterday</span>

            </div>

            <div className="activity">

              <div className="activity-icon">
                ✓
              </div>

              <div>
                <strong>Completed Mission</strong>

                <p>
                  Prompt Engineering Fundamentals
                </p>
              </div>

              <span>2 days ago</span>

            </div>

          </div>

        </div>
      </main>
    </>
  );
}

export default Profile;



