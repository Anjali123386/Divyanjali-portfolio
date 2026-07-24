import "./Experience.css";
import { motion } from "framer-motion";

function Experience() {
  return (
    <section id="experience" className="experience">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        💼 Experience
      </motion.h2>

      <div className="experience-container">
        <motion.div
          className="experience-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ y: -8 }}
        >
          <h3>💻 Web Development Intern</h3>

          <h4>Vaultsphere AI Technologies Pvt.Ltd</h4>

          <p>
            Successfully completed a Web Development Internship where I worked
            on building responsive web applications using modern web
            technologies and improved my frontend development skills.
          </p>

          <ul>
            <li>
              Developed responsive web pages using HTML, CSS and JavaScript.
            </li>
            <li>Worked with React.js to build reusable UI components.</li>
            <li>Improved website performance and user experience.</li>
            <li>Collaborated on real-world web development projects.</li>
          </ul>

          <div className="experience-tags">
            <span>May 2026</span>
            <span>July 2026</span>
            <span>Web Development</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
