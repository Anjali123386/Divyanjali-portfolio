import { motion } from "framer-motion";
import "./Experience.css";

function Experience() {
  return (
    <section id="experience" className="experience">
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Experience
      </motion.h2>

      <motion.div
        className="experience-card"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="date">MAY 2026 – JULY 2026</p>

        <h3>Web Development Intern</h3>

        <h4>VaultSphere</h4>

        <ul>
          <li>
            Built responsive web applications using HTML, CSS, JavaScript and
            React.
          </li>
          <li>Worked on frontend UI development and reusable components.</li>
          <li>
            Improved debugging, problem-solving, and team collaboration skills.
          </li>
        </ul>
      </motion.div>
    </section>
  );
}

export default Experience;
