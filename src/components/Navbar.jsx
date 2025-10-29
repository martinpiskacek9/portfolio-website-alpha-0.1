import "./Navbar.css";
import { Link as ScrollLink } from "react-scroll";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 720);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    const handleResize = () => setIsMobile(window.innerWidth <= 720);

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleNavClick = (section) => {
    if (location.pathname !== "/") {
      navigate(`/?scrollTo=${section}`);
    }
    setMenuOpen(false);
    setShowDropdown(false);
  };

  const handlePortfolioClick = (e) => {
    if (isMobile) {
      e.preventDefault();
      setShowDropdown((prev) => !prev);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <div className="logo">
        <a href="/">MARTIN PISKÁČEK</a>
      </div>

      <ul className="ul">
        <li>
          <ScrollLink to="home" smooth duration={500} onClick={() => handleNavClick("home")}>
            HOME
          </ScrollLink>
        </li>

        <li
          className={`portfolio-item ${showDropdown ? "open" : ""}`}
          onMouseEnter={() => !isMobile && setShowDropdown(true)}
          onMouseLeave={() => !isMobile && setShowDropdown(false)}
        >
          <ScrollLink to="portfolio" smooth duration={500} onClick={handlePortfolioClick}>
            PORTFOLIO
          </ScrollLink>

          <ul className={`dropdown ${showDropdown ? "show" : ""}`}>
            <li>
              <Link className="link" to="/landscapes" onClick={() => handleNavClick("landscapes")}>
                LANDSCAPES
              </Link>
            </li>
            <li>
              <Link className="link" to="/automotive" onClick={() => handleNavClick("automotive")}>
                AUTOMOTIVE
              </Link>
            </li>
            <li>
              <Link className="link" to="/travel" onClick={() => handleNavClick("travel")}>
                TRAVEL
              </Link>
            </li>
            <li>
              <Link className="link" to="/horses" onClick={() => handleNavClick("horses")}>
                PEOPLE & HORSES
              </Link>
            </li>
          </ul>
        </li>

        <li>
          <ScrollLink to="about" smooth duration={500} onClick={() => handleNavClick("about")}>
            ABOUT ME
          </ScrollLink>
        </li>

        <li>
          <ScrollLink to="contact" smooth duration={500} onClick={() => handleNavClick("contact")}>
            CONTACT
          </ScrollLink>
        </li>
      </ul>

      <button
        className="navbar-menu"
        onClick={() => {
          setMenuOpen(!menuOpen);
          setShowDropdown(false);
        }}
      >
        <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} className="navbar-menu-icon" />
      </button>
    </nav>
  );
};

export default Navbar;
