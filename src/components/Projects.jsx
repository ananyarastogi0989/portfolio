import { motion } from "framer-motion";

function Projects() {
  return (
    <section id="projects" className="projects">

      <p className="section-subtitle">Browse My Recent</p>
      <h2>Projects</h2>

      <div className="projects-container">


        <motion.div
          className="project-card"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 1 * 0.15 }}
        >
          <h3>MyLens Full-Stack E-Commerce Web Application</h3>

          <p>
            Built a full-stack e-commerce web application with user authentication,
            product management, shopping cart, and responsive design.
          </p>

          <div className="tech-stack">
            <span>Django</span>
            <span>MySQL</span>
          </div>

          <div className="project-buttons">
  <a
    href="https://github.com/ananyarastogi0989/My-lens-E-commerce-WebApp"
    target="_blank"
    rel="noopener noreferrer"
  >
    GitHub
  </a>

  <a
    href="#"
    target="_blank"
    rel="noopener noreferrer"
  >
    Live Demo
  </a>
</div>
        </motion.div>


        <motion.div
          className="project-card"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 2 * 0.15 }}
        >
          <h3>Tech-Resume-Analyzer</h3>

          <p>
            Java-based application for managing patients,
            doctors, appointments, and records.
          </p>

          <div className="tech-stack">
            <span>Python</span>
            <span>Streamlit</span>
            <span>Regex</span>
            <span>PyPDF</span>
          </div>

          <div className="project-buttons">
            <a href="#">GitHub</a>
          </div>
        </motion.div>

        <motion.div
          className="project-card"
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0 * 0.15 }}
        >
          <h3>Portfolio Website</h3>

          <p>
            Personal portfolio built using React to showcase
            skills, projects, and experience.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>CSS</span>
          </div>

          <div className="project-buttons">
            <a href="#">GitHub</a>
            <a href="#">Live Demo</a>
          </div>
        </motion.div>

        

        

      </div>
    </section>
  );
}

export default Projects;