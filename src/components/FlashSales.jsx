import { useState, useEffect } from "react";
import "../assets/css/flashsales.css";
function FlashSales({ addToCart }) {
  // FIVE HOURS IN SECONDS
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);

  // COUNTDOWN FUNCTION
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((previousTime) => {
        if (previousTime <= 1) {
          return 24 * 60 * 60;
        }

        return previousTime - 1;
      });
    }, 1000);

    // STOP THE TIMER WHEN COMPONENT IS REMOVED
    return () => clearInterval(timer);
  }, []);

  // CONVERT SECONDS TO HOURS, MINUTES AND SECONDS
  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const products = [
    {
      name: "iPhone 15 Pro Max",
      image:
        "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
      price: "₦850,000",
      oldPrice: "₦950,000",
    },
    {
      name: "Wireless Bluetooth",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      price: "₦25,000",
      oldPrice: "₦45,000",
    },
    {
      name: "iPhone 17 Pro",
      image:
        "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500",
      price: "₦900,000",
      oldPrice: "₦1,000,000",
    },
    {
      name: "Samsung Galaxy",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      price: "₦440,000",
      oldPrice: "₦500,000",
    },
  ];

  return (
    <section className="section container" id="flashsales">
      <div className="section-heading">
        <div>
          <h2 data-aos="fade-down">
            FLASH SALES <i className="bx bxs-zap"></i>
          </h2>

          <p className="hurry" data-aos="fade-up">
            Hurry Limited Time Offer!
          </p>
        </div>

        <div className="count-down">
          <span>Ends in:</span>

          <b id="countDown">
            {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}:
            {String(seconds).padStart(2, "0")}
          </b>
        </div>
      </div>

      <div className="product-grids">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <span className="discount">SALE</span>

            <span className="heart-btn">
              <i className="bx bx-heart"></i>
            </span>

            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>

              <div className="price">
                <strong>{product.price}</strong>
                <del>{product.oldPrice}</del>
              </div>

              <div className="star">
                <h4>★★★★★</h4>
              </div>

              <button
                className="add-cart"
                onClick={() =>
                  addToCart({
                    ...product,
                    brand: "Flash Sale",
                  })
                }
              >
                Add Cart <i className="bx bxs-cart"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FlashSales;
