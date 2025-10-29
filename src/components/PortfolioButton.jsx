import "./PortfolioButton.css";
import { Link } from "react-router-dom";

import bgImg1 from "../imgs/backgrounds/_DSC0200.jpg";
import bgImg2 from "../imgs/backgrounds/_DSC9383.jpg";
import bgImg3 from "../imgs/backgrounds/_DSC0329.jpg";
import bgImg4 from "../imgs/backgrounds/_DSC9031.jpg";

const bgImages = [bgImg1, bgImg2, bgImg3, bgImg4];

const PortfolioButton = ({ link, heading, bgIndex = 0 }) => {
  const bgImg = bgImages[bgIndex % bgImages.length];

  return (
    <div className="button-wrapper">
      <Link
        className={`button${bgIndex === 0 ? " img-left" : ""}`}
        to={link}
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        {heading}
      </Link>
    </div>
  );
};

export default PortfolioButton;
