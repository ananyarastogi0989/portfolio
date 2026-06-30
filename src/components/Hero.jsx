import { useEffect, useState } from "react";
import profile from "../assets/profile.jpg";
import { motion } from "framer-motion";

function Hero() {
  const fullText = "Hi, I'm Ananya Rastogi 👋";

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [startTyping, setStartTyping] = useState(false);

  // typing effect
  useEffect(() => {
    if (!startTyping) return;

    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText(fullText.slice(0, index + 1));
        setIndex(index + 1);
      }, 80);

      return () => clearTimeout(timeout);
    }
  }, [index, startTyping]);

  // restart typing when section enters viewport
  const handleTypingRestart = () => {
    setText("");
    setIndex(0);
    setStartTyping(true);
  };

  return (
    <motion.section
      className="hero"
      onViewportEnter={handleTypingRestart}
      viewport={{ once: false, amount: 0.6 }}
    >
      <motion.img
        src={profile}
        alt="Ananya"
        className="profile-img"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />

      <h1 className="typing-text">
        {text}
        <span className="cursor">|</span>
      </h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Aspiring Software Developer
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Computer Science student passionate about Java,
        Data Structures & Algorithms, and modern web development.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() =>
          document.getElementById("projects").scrollIntoView({
            behavior: "smooth",
          })
        }
      >
        View My Work
      </motion.button>
    </motion.section>
  );
}

export default Hero;