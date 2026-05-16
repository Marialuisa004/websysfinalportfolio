import "./Home.css";
import { Link, useLocation } from "react-router-dom";

function Home() {
  const location = useLocation();

  return (
    <div className="home-container">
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

      {/* Hero */}
      <div className="hero">
        <div className="hero-image">
          <img
            src="src/assets/profile.jpeg"
            alt="profile"
          />
        </div>

        <div className="hero-content">
          <div className="line"></div>

          <h1>
            My <br />
            Portfolio
          </h1>

          <p>
            I am a frontend developer passionate about creating modern,
            responsive, and clean user interfaces using React and Vite.
          </p>

     
    

            
          </div>

   
        </div>
      </div>
    
  );
}

export default Home;