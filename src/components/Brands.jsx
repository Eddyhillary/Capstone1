
import "../assets/css/brands.css";

import apple from "../assets/images/Apple-Logo-removebg-preview.png";
import samsung from "../assets/images/samsung-removebg-preview.png";
import tecno from "../assets/images/tecno-brand-logo-phone-symbol-name-black-design-chinese-mobile-illustration-free-vector-removebg-preview (1).png";

import Redmi from "../assets/images/redmi-logo.jpg";
import infinix from "../assets/images/infinix-removebg-preview.png";
import itel from "../assets/images/itel-logo.png";

function Brands({ setSelectedBrand }) {
  const brands = [
    { name: "Apple", image: apple },
    { name: "Samsung", image: samsung },
    { name: "Redmi", image: Redmi },
    { name: "Tecno", image: tecno },
    { name: "Infinix", image: infinix },
    { name: "itel", image: itel },
    {
      name: "Oraimo",
      image:
        "https://cdn-img.oraimo.com/fit-in/300x300/NG/product/2024/08/30/OPB-1201OPB-1201-680-1.png",
    },
  ];

  function handleBrandClick(brand) {
    setSelectedBrand(brand);

    document.getElementById("products").scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <section className="section container" id="brand">
      <div className="section-heading">
        <div>
          <span className="head" data-aos="fade-down">
            Shop by Brand
          </span>

          <h1 className="what" data-aos="fade-up">
            Find What You Need
          </h1>
        </div>
      </div>

      <div className="brand-grid">
        {brands.map((brand) => (
          <button
            className="brand-card"
            key={brand.name}
            onClick={() => handleBrandClick(brand.name)}
          >
            <img src={brand.image} alt={brand.name} />
            <h4 className="brand-name">{brand.name}</h4>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Brands;
