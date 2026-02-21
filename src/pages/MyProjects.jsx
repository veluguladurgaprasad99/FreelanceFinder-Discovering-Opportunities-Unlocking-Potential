import ProjectCard from "../components/ProjectCard";

function MyProjects() {
  const myProjects = [
    {
      title: "AI-Based Automation System",
      budget: "₹ 8000",
      skills: ["Python", "Machine Learning", "Flask"],
      description: `AI automation project that reduces manual effort by automating workflows using ML models.`,
      status: "In Progress"
    },
    {
      title: "Data Analytics Dashboard",
      budget: "₹ 6000",
      skills: ["Python", "Pandas", "Power BI"],
      description: `Analytics dashboard for visualizing business KPIs and trends.`,
      status: "Completed"
    },
    {
      title: "Smart E-Commerce Website",
      budget: "₹ 4200",
      skills: ["React", "Node.js", "MongoDB"],
      description: `E-commerce platform with authentication, cart, checkout, and recommendation engine.`,
      status: "In Review"
    }
  ];

  return (
    <div className="page">
      <h2>My Projects</h2>

      {myProjects.length === 0 ? (
        <p>No projects assigned yet.</p>
      ) : (
        myProjects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            budget={project.budget}
            skills={project.skills}
            description={project.description}
            status={project.status}
          />
        ))
      )}
    </div>
  );
}

export default MyProjects;