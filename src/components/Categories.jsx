
import "../assets/css/categories.css";

import iphone from "../assets/images/Champagne iPhone 16 Pro Duo.png";
import airpod from "../assets/images/airpod-removebg-preview.png";
import smartwatch from "../assets/images/smartwatch-removebg-preview.png";
import ipad from "../assets/images/ipad-removebg-preview.png";
import charger from "../assets/images/charger-removebg-preview.png";
import powerbank from "../assets/images/powerbank-removebg-preview.png";

function Categories({ setSelectedCategory, setSelectedBrand }) {
  const categories = [
    { name: "SmartPhones", image: iphone, alt: "Phone" },
    { name: "Earbuds & HeadPhones", image: airpod, alt: "Airpod" },
    { name: "Smartwatches", image: smartwatch, alt: "Watch" },
    { name: "Tablets", image: ipad, alt: "Tablet" },
    { name: "Accessories", image: charger, alt: "Charger" },
    { name: "Power Bank", image: powerbank, alt: "Power bank" },
  ];

  function handleCategoryClick(category) {
    setSelectedCategory(category);
    setSelectedBrand("");

    document.getElementById("brand").scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <section className="section container" id="categories">
      <div className="section-heading">
        <div>
          <span className="head" data-aos="fade-down">
            Shop by Category
          </span>

          <h1 className="what" data-aos="fade-up">
            Find What You Need
          </h1>
        </div>

        <a href="#categories" id="view-all">
          View All Categories →
        </a>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <button
            className="category-card"
            key={category.name}
            onClick={() => handleCategoryClick(category.name)}
          >
            <img src={category.image} alt={category.alt} />
            <h4>{category.name}</h4>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Categories;