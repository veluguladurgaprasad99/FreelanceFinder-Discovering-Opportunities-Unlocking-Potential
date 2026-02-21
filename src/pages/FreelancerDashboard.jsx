import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";

function FreelancerDashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) {
    return <h3 style={{ textAlign: "center" }}>Please login</h3>;
  }

  return (
    <div className="page">
      {/* User Info */}
      <div className="profile-box">
        <h2>Freelancer Dashboard</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      {/* Dashboard Cards */}
      <div className="card-row">
        <DashboardCard title="Current projects" count="0" button="View projects" />
        <DashboardCard title="Completed projects" count="2" button="View projects" />
        <DashboardCard title="Applications" count="2" button="View Applications" />
        <DashboardCard title="Funds" count="₹ 4200" />
      </div>

      {/* Skills Section */}
      <div className="profile-box">
        <h3>My Skills</h3>
        <div className="skills">
          <span>Python</span>
          <span>JavaScript</span>
          <span>React Js</span>
          <span>Node Js</span>
        </div>

        <h4>Description</h4>
        <p>I am a student and a web developer with skills in MERN stack</p>

        <button className="update-btn">Update</button>
      </div>
    </div>
  );
}

export default FreelancerDashboard;