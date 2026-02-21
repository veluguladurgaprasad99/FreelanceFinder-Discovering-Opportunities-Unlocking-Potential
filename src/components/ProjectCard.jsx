function ProjectCard({
  title = "E-Commerce Website with Recommendation System",
  budget = "₹ 4200",
  skills = ["Python", "JavaScript", "Django", "HTML"],
  status,
  description = `E-Commerce Platform:
A standard frontend and backend to handle user registration, product browsing, search functionality, and checkout processes.

Recommendation Engine:
The intelligence layer that uses algorithms to suggest products.

Database:
Stores product details (category, brand, price) and user interaction history.`,
  bids
}) {
  return (
    <div className="project-card">
      <h3 className="project-title">{title}</h3>

      <p className="budget">
        <strong>Budget:</strong> {budget}
      </p>

      {description && (
        <p className="description">{description}</p>
      )}

      <div className="skills">
        {skills.map((skill, index) => (
          <span className="tag" key={index}>
            {skill}
          </span>
        ))}
      </div>

      {bids && <p className="bid">{bids}</p>}

      {status && (
        <p className={`status ${status.toLowerCase()}`}>
          Status: {status}
        </p>
      )}
    </div>
  );
}

export default ProjectCard;