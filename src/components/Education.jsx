import InternshipNavbar from "./InternshipNavbar";
import bcaImage from "../assets/bca.jpeg";
import mcaImage from "../assets/mca.jpeg";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

function Education() {
  return (
    <>
      <InternshipNavbar />

      <section className="education-page">
        <h1 className="education-title">My Education</h1>

        {/* MCA Section */}
        <div className="education-section">

          <div className="education-image">
            <Tilt
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              perspective={1000}
              scale={1.05}
              transitionSpeed={1500}
            >
              <motion.img
                src={mcaImage}
                alt="VIT"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </Tilt>
          </div>

          <motion.div
            className="education-content"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2>MCA</h2>

            <p className="degree-full-form">
              Master of Computer Applications
            </p>

            <h3>Vellore Institute of Technology</h3>

            <p className="education-duration">
              2025 – 2027
            </p>

            <div className="education-line"></div>

            <p>
              Currently pursuing MCA with a focus on software
              development, data structures & algorithms,
              database systems, and modern web technologies.
            </p>
          </motion.div>

        </div>

        {/* BCA Section */}
        <div className="education-section reverse">

          <div className="education-image">
            <Tilt
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              perspective={1000}
              scale={1.05}
              transitionSpeed={1500}
            >
              <motion.img
                src={bcaImage}
                alt="BCA"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />
            </Tilt>
          </div>

          <motion.div
            className="education-content"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2>BCA</h2>

            <p className="degree-full-form">
              Bachelor of Computer Applications
            </p>

            <h3>National Post Graduate College</h3>

            <p className="education-duration">
              2021 – 2024
            </p>

            <div className="education-line"></div>

            <p>
              Built a strong foundation in programming,
              problem-solving, computer science fundamentals,
              and software development practices.
            </p>
          </motion.div>

        </div>
      </section>
    </>
  );
}

export default Education;