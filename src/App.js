import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import FreelancerDashboard from "./pages/FreelancerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AllProjects from "./pages/AllProjects";
import MyProjects from "./pages/MyProjects";
import Applications from "./pages/Applications";
import ProjectDetails from "./pages/ProjectDetails";
import NewProject from "./pages/NewProject";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/freelancer" element={<FreelancerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/projects" element={<AllProjects />} />
        <Route path="/my-projects" element={<MyProjects />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
        <Route path="/new-project" element={<NewProject />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;