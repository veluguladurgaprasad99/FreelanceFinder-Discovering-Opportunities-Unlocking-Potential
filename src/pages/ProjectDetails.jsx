export default function ProjectDetails() {
  return (
    <div className="project-detail">
      <div>
        <h3>Project Description</h3>
        <p>E-commerce application using MERN stack.</p>
        <button>Submit Project</button>
      </div>

      <div className="chat-box">
        <h4>Chat with Client</h4>
        <p className="msg client">Hello</p>
        <p className="msg freelancer">Hi!</p>
        <input placeholder="Enter message..." />
      </div>
    </div>
  );
}