import { FaLinkedin, FaGithub } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Navbar({ homeSection = "about" }) {
  const navigate = useNavigate();

  const handleHomeClick = (e) => {
  e.preventDefault();

  navigate("/", {
    state: {
      scrollTo: "about",
    },
  });
};

  return (
    <>
      <nav className="navbar">
        <div className="nav-buttons">
          <a href="/resume.pdf" download className="resume-btn">
            Resume
          </a>

          <a href="#contact" className="contact-btn">
            Contact Me
          </a>

          <a
            href="https://www.linkedin.com/in/ananya-rastogi-267721275/"
            target="_blank"
            rel="noreferrer"
            className="social-icon"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/ananyarastogi0989"
            target="_blank"
            rel="noreferrer"
            className="social-icon"
          >
            <FaGithub />
          </a>
        </div>

        <div className="nav-links">

          {/* Home Button */}
          <a
  href="#"
  onClick={(e) => {
    e.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }}
>
  Home
</a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("about")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            About
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("skills")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            Skills
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            Projects
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("research")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            Research & Publications
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            Contact
          </a>

        </div>
      </nav>
    </>
  );
}

export default Navbar;