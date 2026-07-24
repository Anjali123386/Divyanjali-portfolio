import "./Skills.css";

function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>

      <div className="skills-grid">
        <div className="skill-card">
          <h3>💻 Frontend</h3>
          <div className="tags">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>⚙️ Backend</h3>
          <div className="tags">
            <span>Node.js</span>
            <span>Express.js</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>🗄️ Database</h3>
          <div className="tags">
            <span>MongoDB</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>💡 Programming</h3>
          <div className="tags">
            <span>Python</span>
            <span>Java</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>☁️ Cloud</h3>
          <div className="tags">
            <span>AWS</span>
          </div>
        </div>

        <div className="skill-card">
          <h3>🛠️ Tools</h3>
          <div className="tags">
            <span>Git</span>
            <span>GitHub</span>
            <span>VS Code</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
