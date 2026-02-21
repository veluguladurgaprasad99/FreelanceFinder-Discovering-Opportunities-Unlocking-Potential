import ProjectCard from "../components/ProjectCard";

function AllProjects() {
  return (
    <div className="page projects-layout">
      <div className="filters">
        <h4>Filters</h4>
        <label><input type="checkbox" /> Python</label><br />
        <label><input type="checkbox" /> JavaScript</label><br />
        <label><input type="checkbox" /> Django</label><br />
        <label><input type="checkbox" /> React</label>
      </div>

      <div className="projects">
        <ProjectCard />
        <ProjectCard />
      </div>
    </div>
  );
}

export default AllProjects;