import "./Gallery.css";
import { useState, useEffect } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { galleryConfig } from "../galleryConfig";

import bgImg1 from "../imgs/backgrounds/_DSC0200.jpg";
import bgImg2 from "../imgs/backgrounds/_DSC9168.jpg";
import bgImg3 from "../imgs/backgrounds/_DSC9440.jpg";
import bgImg4 from "../imgs/backgrounds/_DSC9031.jpg";

const landscapesImages = import.meta.glob("../imgs/landscapes/*.{jpg,jpeg,png}", { eager: true, import: 'default' });
const automotiveImages = import.meta.glob("../imgs/automotive/*.{jpg,jpeg,png}", { eager: true, import: 'default' });
const travelImages = import.meta.glob("../imgs/travel/*.{jpg,jpeg,png}", { eager: true, import: 'default' });
const horsesImages = import.meta.glob("../imgs/horses/*.{jpg,jpeg,png}", { eager: true, import: 'default' });

const galleries = {
  landscapes: Object.values(landscapesImages),
  automotive: Object.values(automotiveImages),
  travel: Object.values(travelImages),
  horses: Object.values(horsesImages),
};

const bgImages = [bgImg1, bgImg2, bgImg3, bgImg4];

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}

const Gallery = ({ category }) => {
  const galleryItem = galleryConfig.find(item => item.link.trim() === `/${category}`);
  const heading = galleryItem?.heading || "";
  const bgIndex = galleryItem?.bgIndex ?? 0;
  const bgImg = bgImages[bgIndex] || bgImages[0];

  const galleryImages = galleries[category] || [];

  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const width = useWindowWidth();

  let numColumns = 3;
  if (width <= 1000) numColumns = 2;
  if (width <= 600) numColumns = 1;

  const columns = Array.from({ length: numColumns }, () => []);
  galleryImages.forEach((img, index) => {
    columns[index % numColumns].push(img);
  });

  const lightboxSlides = galleryImages.map((img) => ({ src: img }));

  return (
    <div id="gallery" className="gallery">
      <div
        className="gallery-background"
        style={{
          backgroundImage: `linear-gradient(
            rgba(0,0,0,0.5), 
            rgba(0,0,0,0.5), 
            rgba(0,0,0,0.85), 
            rgba(0,0,0,1)
          ), url(${bgImg})`
        }}
      >
        <h1 className="gallery-heading">{heading}</h1>
      </div>

      <div className="gallery-container">
        {columns.map((column, colIdx) => (
          <div className="gallery-column" key={colIdx}>
            {column.map((img) => {
              const index = galleryImages.indexOf(img);
              return (
                <div className="img-wrapper" key={img}>
                  <img
                    src={img}
                    alt="Gallery"
                    loading="lazy"
                    onLoad={(e) => e.currentTarget.parentElement.classList.add("show")}
                    onClick={() => {
                      setCurrentIndex(index);
                      setOpen(true);
                    }}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={lightboxSlides}
        index={currentIndex}
        onIndexChange={setCurrentIndex}
      />
    </div>
  );
};

export default Gallery;
