import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaCertificate } from "react-icons/fa";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <motion.div
        className="about-content"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2>About Me</h2>

        <p>
          Hello! I'm <strong>Divyanjali</strong>, a Computer Science Engineering
          student passionate about Full Stack Web Development and Artificial
          Intelligence. I enjoy creating responsive, user-friendly applications
          and continuously improving my technical skills.
        </p>

        <p>
          I have hands-on experience with React, JavaScript, Node.js,
          Express.js, MongoDB, Python, and Java. My goal is to become a Software
          Engineer and build impactful digital solutions.
        </p>

        <div className="stats">
          <div className="card">
            <FaLaptopCode className="icon" />
            <h3>3+</h3>
            <p>Projects</p>
          </div>

          <div className="card">
            <FaCertificate className="icon" />
            <h3>3</h3>
            <p>Certifications</p>
          </div>

          <div className="card">
            <FaCode className="icon" />
            <h3>10+</h3>
            <p>Technologies</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;
