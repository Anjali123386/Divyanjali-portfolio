import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Contact Me
      </motion.h2>

      <div className="contact-container">
        <div className="contact-info">
          <div className="info-card">
            <FaEnvelope className="contact-icon" />
            <div>
              <h4>Email</h4>
              <p>tdivyanjali291@gmail.com</p>
            </div>
          </div>

          <div className="info-card">
            <FaPhone className="contact-icon" />
            <div>
              <h4>Phone</h4>
              <p>+91 9490812024</p>
            </div>
          </div>

          <div className="info-card">
            <FaMapMarkerAlt className="contact-icon" />
            <div>
              <h4>Location</h4>
              <p>Andhra Pradesh, India</p>
            </div>
          </div>

          <div className="social">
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
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea rows="6" placeholder="Write your message..."></textarea>

          <button>Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
