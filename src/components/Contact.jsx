import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
function Contact() {
  return (
    <section id="contact" className="contact">

      <p className="section-subtitle">Get In Touch</p>
      <h2>Contact Me</h2>

      <div className="contact-card">

  <a href="mailto:ananyarastogi9451@gmail.com">
    <FaEnvelope /> Email
  </a>

  <a href="https://www.linkedin.com/in/ananya-rastogi-267721275/">
    <FaLinkedin /> LinkedIn
  </a>

  <a href="https://github.com/ananyarastogi0989">
    <FaGithub /> GitHub
  </a>

</div>

<footer className="footer">
  <p>Copyright © 2026 Ananya Rastogi. All Rights Reserved.</p>
</footer>

    </section>


  );
}

export default Contact;