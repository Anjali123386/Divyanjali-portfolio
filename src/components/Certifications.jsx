import "./Certifications.css";
import { motion } from "framer-motion";

const certifications = [
  {
    title: "☁️ AWS Cloud Computing",
    description:
      "Completed certification covering cloud computing fundamentals and AWS services.",
    tags: ["AWS", "Cloud"],
  },
  {
    title: "🎓 NPTEL Certification",
    description:
      "Successfully completed an NPTEL course to strengthen technical knowledge.",
    tags: ["NPTEL", "Certified"],
  },
  {
    title: "🚀 Foundation Course on IR4.0 Technologies",
    description:
      "Completed the TECHSAKSHAM Foundation Course on Industry 4.0 Technologies.",
    tags: ["TECHSAKSHAM", "IR4.0"],
  },
  {
    title: "🐍 Python Certification – Infosys",
    description:
      "Completed Python programming certification with hands-on coding practice.",
    tags: ["Python", "Infosys"],
  },
  {
    title: "🗄️ RDBMS PostgreSQL Training",
    description:
      "Completed training on PostgreSQL database concepts, SQL, and relational databases.",
    tags: ["PostgreSQL", "Database"],
  },
  {
    title: "🤖 Artificial Intelligence Foundation – Infosys",
    description:
      "Learned AI fundamentals, machine learning basics, and real-world AI applications.",
    tags: ["AI", "Infosys"],
  },
  {
    title: "📊 Data Science, NLP, Deep Learning & AI – Infosys",
    description:
      "Completed an introductory course covering Data Science, NLP, Deep Learning, and Artificial Intelligence.",
    tags: ["Data Science", "NLP", "Deep Learning"],
  },
];

function Certifications() {
  return (
    <section className="certifications" id="certifications">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        📜 Certifications
      </motion.h2>

      <div className="certification-container">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            className="certification-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <h3>{cert.title}</h3>

            <p>{cert.description}</p>

            <div className="certificate-tags">
              {cert.tags.map((tag, i) => (
                <span key={i}>{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
