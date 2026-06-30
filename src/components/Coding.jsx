import InternshipNavbar from "./InternshipNavbar";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Tilt from "react-parallax-tilt";

const platforms = [
  {
    name: "LeetCode",
    desc: "DSA, Problem Solving & Interview Preparation",
    solved: "150+ Problems",
    link: "https://leetcode.com/u/ananya__0989/"
  },
  {
    name: "Codeforces",
    desc: "Competitive Programming",
    solved: "Programming Questions",
    link: "https://codeforces.com/profile/ananya__0989"
  },
  {
    name: "GeeksforGeeks",
    desc: "Practice & Learning",
    solved: "30+ Problems",
    link: "https://www.geeksforgeeks.org/profile/ananyara0x2h?tab=activity"
  },
  {
    name: "HackerRank",
    desc: "Java & Problem Solving",
    solved: "30+ Problems",
    link: "https://www.hackerrank.com/profile/ananyarastogi091"
  }
];

const achievements = [
  {
    number: "150+",
    label: "Problems Solved"
  },
  {
    number: "4+",
    label: "Coding Platforms"
  },
  {
    number: "60",
    label: "Days Challenge"
  },
  {
    number: "1000+",
    label: "Hours of Learning"
  }
];

const skills = [
  "Data Structures",
  "Algorithms",
  "Java",
  "Problem Solving",
  "Competitive Programming",
  "OOP",
  "DBMS",
  "MySQL"
];

function Coding() {
  return (
    <>
      <InternshipNavbar />

      <section className="coding-page">

        {/* Hero */}
        <motion.div
  className="coding-hero"
  initial={{ opacity: 0, y: -40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  <h1>Coding Journey 🚀</h1>

 <TypeAnimation
  sequence={[
    "Passionate about Problem Solving.",
    1000,
    "Passionate about Competitive Programming.",
    1000,
    "Passionate about Data Structures & Algorithms.",
    1000,
    "Passionate about Continuous Learning.",
    1000,
  ]}
  wrapper="p"
  speed={70}
  repeat={Infinity}
  className="coding-typing-text"
/>
</motion.div>
        {/* Coding Profiles */}
        <h2 className="section-heading">Coding Profiles</h2>

        <div className="coding-grid">
          {platforms.map((platform, index) => (
            <Tilt
              key={platform.name}
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              scale={1.03}
            >
              <motion.div
                className="coding-card"
                initial={{
                  opacity: 0,
                  y: 80,
                  scale: 0.8
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}
                viewport={{
                  once: false,
                  amount: 0.3
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2
                }}
                whileHover={{
                  y: -12,
                  scale: 1.05
                }}
              >
                <h2>{platform.name}</h2>

                <p>{platform.desc}</p>

                <span>{platform.solved}</span>

                <a
                  href={platform.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Profile →
                </a>
              </motion.div>
            </Tilt>
          ))}
        </div>

        {/* Achievements */}
        <h2 className="section-heading">Coding Achievements</h2>

        <div className="coding-stats">
          {achievements.map((item, index) => (
            <motion.div
              key={item.label}
              className="stat-card"
              initial={{
                opacity: 0,
                y: 60,
                scale: 0.8
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1
              }}
              viewport={{
                once: false,
                amount: 0.3
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.15
              }}
              whileHover={{
                y: -10,
                scale: 1.05
              }}
            >
              <h2>{item.number}</h2>
              <p>{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Challenge */}
        <motion.div
          className="challenge-section"
          initial={{
            opacity: 0,
            y: 60
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: false,
            amount: 0.3
          }}
          transition={{
            duration: 0.8
          }}
        >
          <h2>🔥 Dr. Vishwanath 60 Days Challenge</h2>

          <p>
            Successfully completed the 60 Days Coding Challenge,
            strengthening problem-solving skills, consistency,
            and logical thinking through daily coding practice.
          </p>

          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: false }}
              transition={{ duration: 2 }}
            />
          </div>

          <p>100% Completed</p>
        </motion.div>

        {/* Skills */}
        <h2 className="section-heading">Skills Developed</h2>

        <div className="skills-container">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              className="skill-chip"
              initial={{
                opacity: 0,
                y: 30
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: false,
                amount: 0.3
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.08
              }}
              whileHover={{
                scale: 1.1
              }}
            >
              {skill}
            </motion.div>
          ))}
        </div>

      </section>
    </>
  );
}

export default Coding;