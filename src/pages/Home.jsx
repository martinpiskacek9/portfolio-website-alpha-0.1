import "./Home.css";
import { Link } from "react-router-dom";
import { Element, scroller } from "react-scroll";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import Portfolio from "../components/Portfolio";
import About from "../components/About";
import Contact from "../components/Contact";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { galleryConfig } from "../galleryConfig";

const Home = () => {
  const location = useLocation();
  const [index, setIndex] = useState(0);

  const handleLeftClick = () => {
    setIndex((prev) => (prev - 1 + galleryConfig.length) % galleryConfig.length);
  };

  const handleRightClick = () => {
    setIndex((prev) => (prev + 1) % galleryConfig.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % galleryConfig.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const scrollTo = params.get("scrollTo");

    if (scrollTo) {
      setTimeout(() => {
        scroller.scrollTo(scrollTo, {
          duration: 600,
          smooth: "easeInOutQuart",
        });
      }, 50); 
    }
  }, [location]);

  return (
    <>
      <Element
        name="home"
        className="home"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0), rgba(0,0,0,0.6), rgba(0,0,0,1)), url('/imgs/${galleryConfig[index].url}')`
        }}
      >
        <div className="home-container">
          <div className="home-container-controls">
            <button className="arrow-control" onClick={handleLeftClick}>
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <div className="home-container-heading">
              <Link to={galleryConfig[index].link}>{galleryConfig[index].heading}</Link>
            </div>
            <button className="arrow-control" onClick={handleRightClick}>
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </div>
      </Element>

      <Element name="portfolio">
        <Portfolio />
      </Element>

      <Element name="about">
        <About />
      </Element>

      <Element name="contact">
        <Contact />
      </Element>
    </>
  );
};

export default Home;
