import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation(); // 👈 IMPORTANT

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
  }, [location]); // 👈 RUNS ON EVERY ROUTE CHANGE

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h3>SB Works</h3>

      <div className="nav-links">
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <Link to="/freelancer">Dashboard</Link>
            <Link to="/projects">All Projects</Link>
            <Link to="/my-projects">My Projects</Link>
            <Link to="/applications">Applications</Link>
            <Link to="/AdminDashboard.jsx">AdminDashboard</Link>
            

            {/* OPTIONAL: Admin link */}
            {user.role === "admin" && (
              <Link to="/admin">Admin</Link>
            )}

            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}