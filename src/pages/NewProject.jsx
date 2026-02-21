export default function NewProject() {
  return (
    <div className="form-box">
      <h2>Post New Project</h2>
      <input placeholder="Project Title" />
      <textarea placeholder="Description"></textarea>
      <input placeholder="Budget" />
      <input placeholder="Skills (comma separated)" />
      <button>Submit</button>
    </div>
  );
}