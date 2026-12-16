import { useState, useEffect } from "react";
import "../assets/css/hero.css";

import photoWhite from "../assets/images/photo-white.webp";
import iphoneImage from "../assets/images/Champagne iPhone 16 Pro Duo.png";
import photoBlue from "../assets/images/photo-blue-removebg-preview.png";

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Automatic slide transition
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((previousSlide) => (previousSlide + 1) % 3);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* FIRST SLIDE */}
        <div className={activeSlide === 0 ? "hero-content active" : "hero-content"}>
          <div className="hero-text">
            <span className="subtitle">
              <i className="bx bxs-crown"></i>
              <span>Premium</span> Mobile Store
            </span>

            <h1>
              Discover Amazing <span>Products Every Day!</span>
            </h1>

            <p>
              Latest Phones Unbeatable Price, and a smoother shopping
              experience.
            </p>

            <div className="button">
              <a href="#shop" className="btn">
                Shop Now →
              </a>
            </div>
          </div>

          <div className="hero-image">
            <img src={photoWhite} alt="" />
          </div>
        </div>

        {/* SECOND SLIDE */}
        <div className={activeSlide === 1 ? "hero-content active" : "hero-content"}>
          <div className="hero-text">
            <span className="subtitle">
              <i className="bx bxs-crown"></i>
              <span>Premium</span> Mobile Store
            </span>

            <h1>
              Upgrade Your <span>Gadget Today!</span>
            </h1>

            <p>
              Discover technology that makes life easier. and a smoother
              shopping experience.
            </p>

            <div className="button">
              <a href="#shop" className="btn">
                Explore Now →
              </a>
            </div>
          </div>

          <div className="hero-image">
            <img src={iphoneImage} alt="" />
          </div>
        </div>

        {/* THIRD SLIDE */}
        <div className={activeSlide === 2 ? "hero-content active" : "hero-content"}>
          <div className="hero-text">
            <span className="subtitle">
              <i className="bx bxs-crown"></i>
              <span>Premium</span> Mobile Store
            </span>

            <h1>
              Discover Amazing <span>Deals EveryDay!</span>
            </h1>

            <p>
              Find the latest product at affordable prices, and a smoother
              shopping experience.
            </p>

            <div className="button">
              <a href="#shop" className="btn">
                Shop Now →
              </a>
            </div>
          </div>

          <div className="hero-image">
            <img src={photoBlue} alt="" />
          </div>
        </div>

        {/* SLIDE NAVIGATION DOTS */}
        <div className="dots">
          <button
            className={activeSlide === 0 ? "dot active" : "dot"}
            onClick={() => setActiveSlide(0)}
          ></button>

          <button
            className={activeSlide === 1 ? "dot active" : "dot"}
            onClick={() => setActiveSlide(1)}
          ></button>

          <button
            className={activeSlide === 2 ? "dot active" : "dot"}
            onClick={() => setActiveSlide(2)}
          ></button>
        </div>

      </div>
    </section>
  );
}

export default Hero;