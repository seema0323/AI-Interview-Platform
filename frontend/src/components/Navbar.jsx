import { Link, useLocation } from "react-router-dom";
import { FaRobot } from "react-icons/fa";

function Navbar() {
  const location = useLocation();

  const navStyle = (path) => ({
    color: location.pathname === path ? "#F59E0B" : "#ffffff",
    textDecoration: "none",
    fontWeight: "600",
    transition: "0.3s",
  });

  return (
    <nav
      style={{
        background: "#111827",
        color: "white",
        padding: "18px 60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        borderBottom: "1px solid #374151",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <FaRobot color="#F59E0B" size={30} />

        <h2
          style={{
            margin: 0,
            fontWeight: "700",
            letterSpacing: "1px",
          }}
        >
          AI Interview
        </h2>
      </div>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          gap: "35px",
          alignItems: "center",
        }}
      >
        <Link to="/" style={navStyle("/")}>
          Home
        </Link>

        <Link to="/dashboard" style={navStyle("/dashboard")}>
          Dashboard
        </Link>

        <Link to="/interview" style={navStyle("/interview")}>
          Interview
        </Link>

        <Link to="/profile" style={navStyle("/profile")}>
          Profile
        </Link>
      </div>

      {/* Login Button */}
      <Link
        to="/login"
        style={{
          background: "#F59E0B",
          color: "#111827",
          padding: "12px 24px",
          borderRadius: "10px",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        Login
      </Link>
    </nav>
  );
}

export default Navbar;