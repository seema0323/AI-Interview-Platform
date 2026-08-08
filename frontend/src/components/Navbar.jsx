import { Link } from "react-router-dom";

function Navbar() {
  return (
<<<<<<< HEAD
    <nav className="navbar">

      <div className="logo">
        AI Interview Pro
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>
      </div>

=======
    <nav style={{ padding: "20px", background: "#1e293b", color: "white" }}>
      <h2>AI Interview Platform</h2>

      <div style={{ marginTop: "10px" }}>
        <Link to="/" style={{ color: "white", marginRight: "15px" }}>Home</Link>
        <Link to="/dashboard" style={{ color: "white", marginRight: "15px" }}>Dashboard</Link>
        <Link to="/profile" style={{ color: "white", marginRight: "15px" }}>Profile</Link>
        <Link to="/login" style={{ color: "white" }}>Login</Link>
      </div>
>>>>>>> origin/soni
    </nav>
  );
}

export default Navbar;