import "./Projects.css";
function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <div className="project-container">
        <div className="project-card">
          <h3>🌐 Portfolio Website</h3>

          <p>
            A modern responsive portfolio developed using React to showcase my
            skills, projects, certifications and contact information.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>

          <div className="project-buttons">
            <a href="YOUR_GITHUB_LINK" target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href="#" target="_blank" rel="noreferrer">
              Live Demo
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>🎓 Student Management System</h3>

          <p>
            A web application to manage student records, attendance and academic
            information efficiently.
          </p>

          <div className="tech-stack">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>

          <div className="project-buttons">
            <a href="YOUR_GITHUB_LINK" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>📝 Word, Character & Vowel Counter</h3>

          <p>
            A MapReduce-based project that counts words, characters and vowels
            from input text efficiently.
          </p>

          <div className="tech-stack">
            <span>Java</span>
            <span>Hadoop</span>
            <span>MapReduce</span>
          </div>

          <div className="project-buttons">
            <a href="YOUR_GITHUB_LINK" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
