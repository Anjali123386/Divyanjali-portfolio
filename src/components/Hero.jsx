import profile from "../assets/profile.jpg";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-left"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h3>Hello, I'm</h3>

        <h1>Thulluru Divyanjali</h1>

        <h2>
          <Typewriter
            words={[
              "Computer Science Engineering Student",
              "Full Stack Developer",
              "React Developer",
              "Python Programmer",
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={40}
            delaySpeed={2000}
          />
        </h2>

        <p>
          Passionate about building modern web applications and solving
          real-world problems using technology. I enjoy learning new
          technologies and creating responsive websites.
        </p>

        <div className="hero-buttons">
          <a href="/anjuu_resume.pdf" download>
            <button className="btn-primary">Download Resume</button>
          </a>

          <a href="#contact">
            <button className="btn-secondary">Contact Me</button>
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/YOUR_GITHUB"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/YOUR_LINKEDIN"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-right"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <img src={profile} alt="Thulluru Divyanjali" />
      </motion.div>
    </section>
  );
}

export default Hero;
