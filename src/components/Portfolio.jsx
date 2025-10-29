import "./Portfolio.css";
import PortfolioButton from "./PortfolioButton";
import { Element } from "react-scroll";

const Portfolio = () => {
  return (
    <Element className="portfolio">
      
      <h2 className="portfolio-heading">
        MY GALLERIES
      </h2>

      <div className="portfolio-buttons">
        <PortfolioButton link="/landscapes" heading="LANDSCAPES" bgIndex={0} />
        <PortfolioButton link="/automotive" heading="AUTOMOTIVE" bgIndex={1} />
        <PortfolioButton link="/travel" heading="TRAVEL" bgIndex={2} />
        <PortfolioButton link="/horses" heading="PEOPLE & HORSES" bgIndex={3} />
      </div>
        
    </Element>
  )
}

export default Portfolio;