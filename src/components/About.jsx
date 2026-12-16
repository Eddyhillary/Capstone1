import "../assets/css/about.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-container">
        <div className="about-image" data-aos="flip-left">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900"
            alt=""
          />
        </div>

        <div className="about-content" data-aos="fade-right">
          <span className="about-tag">About Us</span>

          <h2>
            Your <span>Trusted</span> Mobile Shop
          </h2>

          <p>
            At GlobalVentures, we bring the latest smartphones, gadgets and
            accessories with the best prices and reliable service. Shop
            with Confidence!
          </p>

          <a href="#shop" className="about-btn">
            Discover More &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;