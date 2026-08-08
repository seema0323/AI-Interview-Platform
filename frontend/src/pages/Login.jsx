

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedCandidate = JSON.parse(
      localStorage.getItem("candidate")
    );

    if (!savedCandidate) {
      alert("No account found. Please create an account first.");
      return;
    }

    if (
      email === savedCandidate.email &&
      password === savedCandidate.password
    ) {
      alert("Login successful!");

      localStorage.setItem("loggedIn", "true");

      navigate("/dashboard");
    } else {
      alert("Invalid email or password.");
    }
  };

  return (
    <>
      <Navbar />

      <main className="auth-page">

        <div className="auth-card">

          <div className="auth-logo">AI</div>

          <h1>Welcome back</h1>

          <p className="auth-subtitle">
            Sign in to continue your interview preparation.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Email</label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="auth-options">

              <label className="remember">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#">Forgot password?</a>

            </div>

            <button
              type="submit"
              className="auth-button"
            >
              Sign In
            </button>

          </form>

          <p className="auth-footer">
            Don't have an account?{" "}
            <Link to="/signup">Create one</Link>
          </p>

        </div>

      </main>
    </>
  );
}

export default Login;

