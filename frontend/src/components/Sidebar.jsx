import {
  FaHome,
  FaRobot,
  FaChartBar,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#191919",
        color: "white",
        padding: "30px 20px",
        position: "fixed",
        left: 0,
        top: 0,
      }}
    >
      <h2
        style={{
          color: "#fab162",
          marginBottom: "40px",
          textAlign: "center",
        }}
      >
        AI Interview
      </h2>

      <NavLink
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "white",
          textDecoration: "none",
          marginBottom: "25px",
        }}
      >
        <FaHome />
        Home
      </NavLink>

      <NavLink
        to="/dashboard"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "white",
          textDecoration: "none",
          marginBottom: "25px",
        }}
      >
        <FaChartBar />
        Dashboard
      </NavLink>

      <NavLink
        to="/interview"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "white",
          textDecoration: "none",
          marginBottom: "25px",
        }}
      >
        <FaRobot />
        Interview
      </NavLink>

      <NavLink
        to="/profile"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "white",
          textDecoration: "none",
          marginBottom: "25px",
        }}
      >
        <FaUser />
        Profile
      </NavLink>

      <NavLink
        to="/login"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "white",
          textDecoration: "none",
          marginTop: "60px",
        }}
      >
        <FaSignOutAlt />
        Login
      </NavLink>
    </div>
  );
}

export default Sidebar;