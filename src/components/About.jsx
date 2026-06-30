import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  return (
    <motion.section
      id="about"
      className="about"
      
      viewport={{ once: false, amount: 0.5 }}
    >
      <p className="about-subtitle">Get To Know More</p>
      <h2>About Me</h2>

      <div className="about-container">

        {/* ---------------- CARDS ---------------- */}
        <div className="about-cards">
          {[
  {
    title: "💼 Internship",
    line1: "Backend Development Intern",
    line2: "Digicoders Technologies Pvt. Ltd., Lucknow",
    route: "/internship"
  },
  {
    title: "🎓 Education",
    line1: "Master of Computer Applications",
    line2: "Vellore Institute of Technology",
    route: "/education"
  },
  {
    title: "💻 Coding",
    line1: "LeetCode • Codeforces • GeeksforGeeks • HackerRank",
    line2: "Actively solving DSA problems.",
    route: "/coding"
  }
].map((item, index) => (
            <motion.div
  key={item.title}
  className="card"
  onClick={
  item.route
    ? () => navigate(`${item.route}?from=about`)
    : undefined
}
  style={{ cursor: item.route ? "pointer" : "default" }}
  initial={{ opacity: 0, y: 30, scale: 0.9 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  viewport={{ once: false, amount: 0.3 }}
  transition={{
    duration: 0.5,
    delay: index * 0.15
  }}
>
  <h3>{item.title}</h3>
  <p>{item.line1}</p>
  <p>{item.line2}</p>
</motion.div>
          ))}
        </div>

        {/* ---------------- ABOUT CONTENT ---------------- */}
        <div className="about-content">

          <h1 className="typing-text">
  Hi, I'm Ananya Rastogi 👋
</h1>

          <p>
            Computer Science student passionate about Software Development, Data Structures & Algorithms, and Web Development. I enjoy building projects using Java, HTML, CSS, JavaScript, and React, while continuously improving my problem-solving skills through coding challenges.<br />
            I have also completed an internship that provided hands-on experience working on real-world projects and collaborating in a professional environment. I am always eager to learn new technologies and contribute to impactful software solutions.
          </p>

        </div>

      </div>
    </motion.section>
  );
}

export default About;