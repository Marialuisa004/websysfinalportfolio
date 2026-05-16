import "./AboutMe.css";
import { Link, useLocation } from "react-router-dom";
import profile from "../assets/profile.jpeg";

function AboutMe() {
  const location = useLocation();

  return (
    <div className="about-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Maria Luisa Alos</div>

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

      {/* About Section */}
      <div className="about-container">
        {/* Left Content */}
        <div className="about-content">
          <h1>About Me</h1>

          <p>
            Hello! I’m Maria, a frontend developer specializing in modern and
            responsive web design using React and Vite.
          </p>

          <p>
            I enjoy creating clean interfaces and beautiful user experiences for
            websites and applications.
          </p>
        
             
              <li>
                <ul>
                  <li>Favorite Color: Black</li>
                  <li>Favorite Food: Pizza</li>
                  <li> I like watching anime</li>
                  <li>And Some tutorial about coding</li>
                </ul>
              </li>
          

        
        </div>

        {/* Right Image */}
        <div className="about-image">
          <img src={profile} alt="profile" />
        </div>
      </div>
    </div>
  );
}

export default AboutMe;