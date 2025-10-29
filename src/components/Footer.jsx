import "./Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";


const Footer = () => {
  return (
    <footer className="footer">
        <div className="socials">
            <Link to="#"><FontAwesomeIcon icon={faInstagram} className="icon" /></Link>
            <Link to="#"><FontAwesomeIcon icon={faFacebook} className="icon" /></Link>
        </div>
        <p>&copy; Martin Piskáček 2025</p>
    </footer>
  )
}

export default Footer
