import { motion } from "framer-motion";
import "./Skills.css";

const skills = [
  { name: "HTML", level: "95%" },
  { name: "CSS", level: "90%" },
  { name: "JavaScript", level: "90%" },
  { name: "React.js", level: "85%" },
  { name: "Node.js", level: "80%" },
  { name: "Express.js", level: "80%" },
  { name: "MongoDB", level: "75%" },
  { name: "Python", level: "90%" },
  { name: "Java", level: "85%" },
  { name: "Git & GitHub", level: "80%" },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
        Skills
      </motion.h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <motion.div
            className="skill"
            key={index}
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="skill-title">
              <span>{skill.name}</span>
              <span>{skill.level}</span>
            </div>

            <div className="progress-bar">
              <div className="progress" style={{ width: skill.level }}></div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
