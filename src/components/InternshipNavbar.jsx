import { Link, useNavigate } from "react-router-dom";

function InternshipNavbar() {
  const navigate = useNavigate();

  const goToSection = (section) => {
    navigate("/", {
      state: {
        scrollTo: section,
      },
    });
  };

  return (
    <nav className="internship-navbar">
      <button
  className="home-btn"
  onClick={() => goToSection("about")}
>
  ← Home
</button> 

      <div className="nav-links">
        <button onClick={() => goToSection("about")}>
          About
        </button>

        <button onClick={() => goToSection("skills")}>
          Skills
        </button>

        <button onClick={() => goToSection("projects")}>
          Projects
        </button>

        <button onClick={() => goToSection("research")}>
          Research & Publications
        </button>

        <button onClick={() => goToSection("contact")}>
          Contact
        </button>
      </div>
    </nav>
  );
}

export default InternshipNavbar;