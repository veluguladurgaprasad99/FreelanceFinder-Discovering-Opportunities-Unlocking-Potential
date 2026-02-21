import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) {
    return <h3 style={{ textAlign: "center" }}>Please login as admin</h3>;
  }

  return (
    <div className="admin-page">
      <h2 className="admin-title">Admin Dashboard</h2>

      <div className="card-row">
        <DashboardCard title="All Projects" count="12" button="View Projects" />
        <DashboardCard title="Completed Projects" count="6" button="View" />
        <DashboardCard title="Applications" count="18" button="View" />
        <DashboardCard title="Users" count="9" button="View Users" />
      </div>

      <div className="admin-info">
        <h3>Admin Profile</h3>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>
    </div>
  );
}