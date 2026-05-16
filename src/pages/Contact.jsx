import "./Contact.css";
import { Link, useLocation } from "react-router-dom";

function Contact() {
  const location = useLocation();

  return (
    <div className="contact-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Maria Portfolio</div>

        <ul className="nav-links">
          <li>
            <Link
              to="/"
              className={location.pathname === "/" ? "active" : ""}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className={location.pathname === "/about" ? "active" : ""}
            >
              About Me
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              className={location.pathname === "/contact" ? "active" : ""}
            >
              Contact
            </Link>
          </li>
        </ul>

        <div className="menu">
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* Contact Section */}
      <div className="contact-container">
        {/* Left Side */}
        <div className="contact-info">
          <h1>Contact Me</h1>

          <p>
            Feel free to reach out anytime. I’m available for frontend
            development projects, collaborations, and creative work.
          </p>

          <div className="info-box">
            <h3>Email</h3>
            <span>maria@email.com</span>
          </div>

          <div className="info-box">
            <h3>Phone</h3>
            <span>+63 912 345 6789</span>
          </div>

          <div className="info-box">
            <h3>Location</h3>
            <span>Philippines</span>
          </div>
        </div>

        {/* Right Side */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;