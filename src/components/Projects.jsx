import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./Projects.css";

const projects = [
  {
    title: "College Bus Tracking System",
    description:
      "A real-time college bus tracking application that helps students track buses, view routes, and estimate arrival times.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "#",
    demo: "#",
  },
  {
    title: "Student Result Management",
    description:
      "A web application to manage student records, calculate marks, and generate result reports automatically.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "#",
    demo: "#",
  },
  {
    title: "Personal Portfolio",
    description:
      "A modern responsive portfolio website built using React to showcase skills, projects, certifications, and experience.",
    tech: ["React", "CSS", "Framer Motion"],
    github: "#",
    demo: "#",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="buttons">
              <a href={project.github}>
                <FaGithub /> GitHub
              </a>

              <a href={project.demo}>
                <FaExternalLinkAlt /> Live Demo
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
