import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate, Link } from "react-router-dom"; // ✅ added Link here

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setUser(decoded);
    } catch (err) {
      console.error("Token decode failed:", err);
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return <p className="text-center mt-5">Loading dashboard...</p>;

  return (
    <div className="container mt-5 text-center">
      <h2>Welcome, {user.role.toUpperCase()}</h2>

      {user.role === "student" && <p>You can view upcoming events and register.</p>}
      {user.role === "club_head" && <p>You can create and manage club events.</p>}
      {user.role === "faculty" && <p>You can approve or review events.</p>}
      {user.role === "admin" && <p>You have full control over events, users, and venues.</p>}

      {/* ✅ Go to Events Button */}
      <div className="mt-4">
        <Link to="/events" className="btn btn-outline-primary">
          Go to Events
        </Link>
      </div>

      <button className="btn btn-danger mt-3" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;