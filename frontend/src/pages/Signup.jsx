

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Auth.css";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    jobRole: "Software Engineer",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      alert("Please fill in all required fields.");
      return;
    }

    // Save user temporarily in browser
    localStorage.setItem(
      "candidate",
      JSON.stringify(formData)
    );

    alert("Account created successfully!");

    navigate("/dashboard");
  };

  return (
    <>
      <Navbar />

      <main className="auth-page">
        <div className="auth-card">

          <div className="auth-logo">AI</div>

          <h1>Create your account</h1>

          <p className="auth-subtitle">
            Start preparing for your technical interviews today.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>

            <input
              type="text"
              name="name"
              placeholder="Isabella Rossi"
              value={formData.name}
              onChange={handleChange}
            />

            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />

            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
            />

            <label>Job Role</label>

            <select
              name="jobRole"
              value={formData.jobRole}
              onChange={handleChange}
            >
              <option>Software Engineer</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
              <option>Data Scientist</option>
            </select>

            <button type="submit" className="auth-button">
              Create Account
            </button>

          </form>

          <p className="auth-footer">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </p>

        </div>
      </main>
    </>
  );
}

export default Signup;

