import { useState, useEffect } from "react";
import "../assets/css/footer.css";

// Import product images
import photoWhite from "../assets/images/photo-white.webp";
import iphoneImage from "../assets/images/Champagne iPhone 16 Pro Duo.png";
import photoBlue from "../assets/images/photo-blue-removebg-preview.png";
import airpod from "../assets/images/airpod-removebg-preview.png";
import smartwatch from "../assets/images/smartwatch-removebg-preview.png";
import ipad from "../assets/images/ipad-removebg-preview.png";
import charger from "../assets/images/charger-removebg-preview.png";
import powerbank from "../assets/images/powerbank-removebg-preview.png";

function Footer() {
  const images = [
    photoWhite,
    iphoneImage,
    photoBlue,
    airpod,
    smartwatch,
    ipad,
    charger,
    powerbank,
  ];

  const [currentImage, setCurrentImage] = useState(0);

  // Automatically change images every 3 seconds
  useEffect(() => {
    const slider = setInterval(() => {
      setCurrentImage((previousImage) => (previousImage + 1) % images.length);
    }, 3000);

    return () => clearInterval(slider);
  }, [images.length]);

  return (
    <footer className="footer">
      <div className="footer-grid">

        {/* BRAND */}
        <div className="footer-about">
          <a href="#home" className="footer-logo">
            GLOBAL <span>VENTURES</span>
          </a>

          <p>SmartPhones. BetterLife.</p>

          <div className="socials">
            <a href="#" aria-label="Facebook">
              <i className="bx bxl-facebook"></i>
            </a>

            <a
              href="https://wa.me/2348132652828"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <i className="bx bxl-whatsapp"></i>
            </a>

            <a href="#" aria-label="TikTok">
              <i className="bx bxl-tiktok"></i>
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#categories">Categories</a>
          <a href="#brand">Brand</a>
          <a href="#flashsales">FlashSales</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </div>

        {/* SUPPORT */}
        <div className="footer-column">
          <h3>Support</h3>
          <a href="#faq">FAQs</a>
          <a href="#shipping-policy">Shipping Policy</a>
          <a href="#return-policy">Return Policy</a>
          <a href="#privacy-policy">Privacy Policy</a>
          <a href="#terms">Terms and Conditions</a>
        </div>

        {/* CONTACTS */}
        <div className="footer-column">
          <h3>Contacts</h3>

          <a href="tel:+2348132652828">
            <i className="bx bx-phone"></i>
            +234 813 265 2828
          </a>

          <a href="mailto:support@globalventure.com">
            <i className="bx bx-envelope"></i>
            support@globalventure.com
          </a>

          <a href="#">
            <i className="bx bx-map"></i>
            Enugu, Nigeria
          </a>
        </div>

        {/* IMAGE SLIDER */}
        <div className="footer-slider">
          

          <div className="footer-slider-image">
            <img
              key={currentImage}
              src={images[currentImage]}
              alt={`Global Ventures product ${currentImage + 1}`}
            />
          </div>

          <div className="footer-slider-dots">
            {images.map((image, index) => (
              <button
                key={index}
                className={currentImage === index ? "active" : ""}
                onClick={() => setCurrentImage(index)}
                aria-label={`Show image ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="copy-right">
        <p>&copy; 2026 GLOBAL VENTURES. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;