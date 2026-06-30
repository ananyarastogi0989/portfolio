import { motion } from "framer-motion";
import InternshipNavbar from "./InternshipNavbar";

const technologies = [
  "Python",
  "Django",
  "HTML",
  "CSS",
  "JavaScript",
  "Bootstrap",
  "MySQL",
  "REST API",
  "Git",
  "GitHub"
];

function Internship() {


  return (
    <>
      <InternshipNavbar />

      <section className="internship-page">

        {/* Hero Section */}
        <div className="internship-hero">

          <div className="internship-image">
            <img
              src="/internship-photo.webp"
              alt="Internship"
            />
          </div>

          <div className="internship-content">

            <h1>Backend Development Internship</h1>

            <p className="company-name">
              Digicoders Technologies Pvt. Ltd., Lucknow
            </p>

            <div className="divider"></div>

            <p className="internship-description">
              Worked on backend development, REST APIs,
              database management and collaborative software
              development using Django and MySQL.
            </p>

            <p className="internship-description">
              During the internship, I developed the
              MyLens Full-Stack E-Commerce Web Application
              featuring shopping cart functionality,
              payment integration, user authentication,
              order tracking and an innovative virtual
              lens try-on experience.
            </p>

            

          </div>

        </div>

        {/* Rest of your code remains exactly the same */}

        {/* Technologies Section */}
<div className="tech-section">
  <h2>Technologies Used</h2>

  <div className="tech-grid">
    {technologies.map((tech, index) => (
      <motion.div
        key={tech}
        className="tech-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{
          duration: 0.5,
          delay: index * 0.15, // 👈 makes them appear one by one
        }}
      >
        {tech}
      </motion.div>
    ))}
  </div>
</div>
        {/* Responsibilities Section */}
        <div className="responsibility-section">
  <h2>Key Responsibilities</h2>

  <div className="responsibility-grid">
    {[
      {
        title: "API Development",
        desc: "Developed and tested REST APIs for backend services."
      },
      {
        title: "Database Management",
        desc: "Designed and managed database structures for applications."
      },
      {
        title: "Version Control",
        desc: "Used Git and GitHub for code management and collaboration."
      },
      {
        title: "Team Collaboration",
        desc: "Worked with mentors and developers to solve real-world problems."
      }
    ].map((item, index) => (
      <motion.div
        key={item.title}
        className="responsibility-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{
          duration: 0.5,
          delay: index * 0.15
        }}
      >
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </motion.div>
    ))}
  </div>
</div>
        {/* Stats Section */}
        <div className="stats-section">
  {[
    { number: "12+", label: "Technologies Used" },
    { number: "12", label: "Weeks Completed" },
    { number: "3+", label: "Modules Developed" },
    { number: "100%", label: "Certificate Earned" }
  ].map((item, index) => (
    <motion.div
      key={item.label}
      className="stat-card"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15
      }}
    >
      <h2>{item.number}</h2>
      <p>{item.label}</p>
    </motion.div>
  ))}
</div>

        {/* Project Section */}
        <div className="project-section">

          <h2>Featured Internship Project</h2>

          <div className="project-card">

            <h3>MyLens - Full Stack E-Commerce Web Application</h3>

            <p>
              Developed a full-stack e-commerce platform for
              contact lenses using Django and MySQL.
            </p>

            <ul>
              <li>Integrated 3D Virtual Lens Try-On Feature</li>
              <li>Implemented Shopping Cart Functionality</li>
              <li>Integrated Payment Gateway</li>
              <li>Built User Authentication System</li>
              <li>Created Order Tracking Module</li>
              <li>Responsive UI for Multiple Devices</li>
            </ul>

            <div className="project-buttons">

              <a
                href="https://github.com/ananyarastogi0989/My-lens-E-commerce-WebApp"
                target="_blank"
                rel="noreferrer"
              >
                GitHub Repository
              </a>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default Internship;