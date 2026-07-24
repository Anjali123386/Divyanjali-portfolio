import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>

      <p className="about-text">
        Hello! I'm <strong>Thulluru Divyanjali</strong>, a Computer Science
        Engineering student passionate about Full Stack Web Development and
        Software Development. I enjoy building responsive web applications,
        learning new technologies, and solving real-world problems through
        coding.
      </p>

      <div className="about-details">
        <div className="detail-card">
          <h3>📍 Location</h3>
          <p>Andhra Pradesh, India</p>
        </div>

        <div className="detail-card">
          <h3>📧 Email</h3>
          <p>tdivyanjali291@gmail.com</p>
        </div>

        <div className="detail-card">
          <h3>📱 Phone</h3>
          <p>+91 9490812024</p>
        </div>
      </div>
    </section>
  );
}

export default About;
