import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./VisaCarousel.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import america from "../images/amerika.jpg";
import germany from "../images/almanya.jpg";
import france from "../images/fransa.jpg";
import italy from "../images/italya.png";
import england from "../images/ingiltere.jpg";
import dubai from "../images/dubai.jpg";
import greece from "../images/yunanistan.jpg";

const VisaCarousel = () => {
  const countries = [
    { name: "Amerika", path: "/amerika", image: america },
    { name: "Almanya", path: "/almanya", image: germany },
    { name: "Fransa", path: "/fransa", image: france },
    { name: "İtalya", path: "/italya", image: italy },
    { name: "İngiltere", path: "/ingiltere", image: england },
    { name: "Dubai", path: "/dubai", image: dubai },
    { name: "Yunanistan", path: "/yunanistan", image: greece },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextCard = () => {
    setActiveIndex((prev) => (prev + 1) % countries.length);
  };

  const prevCard = () => {
    setActiveIndex((prev) =>
      prev === 0 ? countries.length - 1 : prev - 1
    );
  };

  // Kartların pozisyonunu hesaplayan fonksiyon:
  const getCardStyle = (i) => {
    const distance = i - activeIndex;

    // Çember etkisi için mesafeyi wrap ediyoruz:
    const total = countries.length;
    const half = Math.floor(total / 2);

    let d = distance;
    if (d > half) d -= total;
    if (d < -half) d += total;

    const translateZ = 300 - Math.abs(d) * 120; // derinlik
    const translateX = d * 200; //yana kayma
    const scale = 1 - Math.abs(d) * 0.1;

    return {
      transform: `
        translateX(-50%)
        translateX(${translateX}px)
        translateZ(${translateZ}px)
        scale(${scale})
      `,
      zIndex: 1000 - Math.abs(d),
      opacity: Math.abs(d) > half ? 0 : 1,
    };
  };

  return (
    <div className="visa-carousel">
      <button className="carousel-btn prev" onClick={prevCard}>
        <FaChevronLeft className="slider-btn"/>
      </button>
      <div className="carousel-3d-scene">
        <div className="carousel-3d-track">
          {countries.map((country, i) => (
            <Link
              to={country.path}
              key={i}
              className="visa-card-3d"
              style={getCardStyle(i)}
            >
              <div className="card-item">
                <img src={country.image} alt={country.name} className="country-img"/>
                <h3 className="country-name">{country.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <button className="carousel-btn next" onClick={nextCard}>
        <FaChevronRight className="slider-btn"/>
      </button>
    </div>
  );
};

export default VisaCarousel;
