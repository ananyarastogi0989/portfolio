import { motion } from "framer-motion";
function Skills() {
  return (
    <section id="skills" className="skills">

      <p className="section-subtitle">Explore My</p>
      <h2>Skills</h2>

      <div className="skills-categories">
  {[
    {
      title: "Programming Languages",
      skills: ["Java", "Python", "C++"]
    },
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "React", "Javascript", "Bootstrap"]
    },
    {
      title: "Backend Development",
      skills: ["Django", "REST APIs"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "SQL", "MySQL"]
    }
  ].map((item, index) => (
    <motion.div
      key={item.title}
      className="skill-card"
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15
      }}
    >
      <h3>{item.title}</h3>

      <div className="skills-list">
        {item.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </motion.div>
  ))}
</div>

    </section>
  );
}

export default Skills;