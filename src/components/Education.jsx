import "./Education.css";
import { motion } from "framer-motion";

function Education() {
  return (
    <section id="education" className="education">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        🎓 Education
      </motion.h2>

      <div className="education-container">
        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -8 }}
        >
          <h3>B.Tech</h3>

          <h4>Computer Science Engineering</h4>

          <p>Geethanjali Institute of Science and Technology</p>

          <div className="education-tags">
            <span>2023 - 2027</span>
            <span>CGPA: 8.75 / 10</span>
          </div>
        </motion.div>

        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ y: -8 }}
        >
          <h3>Intermediate</h3>

          <h4>MPC</h4>

          <p>Vivekananda Junior College</p>

          <div className="education-tags">
            <span>2021 - 2023</span>
            <span>Percentage: 81.4%</span>
          </div>
        </motion.div>

        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          whileHover={{ y: -8 }}
        >
          <h3>SSC</h3>

          <h4>Secondary School</h4>

          <p>NPR ZPP High School</p>

          <div className="education-tags">
            <span>2020 - 2021</span>
            <span>Percentage: 96%</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Education;
