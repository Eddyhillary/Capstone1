import { useEffect } from "react";
import "../assets/css/products.css";

// ================= APPLE PHONES =================
import iphone16pro from "../assets/images/Champagne iPhone 16 Pro Duo.png";
import iphone13 from "../assets/images/Apple/Phones/13-pro-Gold.webp";
import iphone11 from "../assets/images/Apple/Phones/Iphone 11.jpg";
import iphone15 from "../assets/images/Apple/Phones/Iphone 15.jpg";
import iphone16 from "../assets/images/Apple/Phones/amanz-7mMvHZePkT8-unsplash.jpg";
import iphone14 from "../assets/images/Apple/Phones/apple-iphone-14-pro-max-1.jpg";
import iphone12 from "../assets/images/Apple/Phones/apple-iphone-12-pro-max-1.jpg";
import iphone17 from "../assets/images/Apple/Phones/igor-omilaev-3EYu6B86yWk-unsplash.jpg";
import iphone18 from "../assets/images/Apple/Phones/IPHONE 18 PRO MAX 256GB A3473 LL_A ESIM BURGUNDY.jpg";
import iphoneXsMax from "../assets/images/Apple/Phones/apple-iphone-xs-max-5.jpg";
import iphoneX from "../assets/images/Apple/Phones/apple-iphone-x-new-2.jpg";
import iphoneXr from "../assets/images/Apple/Phones/Iphone Xr.jpg";

// ================= APPLE EARBUDS AND HEADPHONES =================
import airpodsPro2 from "../assets/images/Apple/Earbuds/Airpods Pro 2.jpg";
import airpodsPro3 from "../assets/images/Apple/Earbuds/Apple-AirPods-Pro-3-hero-250909_inline.jpg.large.jpg";
import headphoneMax1 from "../assets/images/Apple/Earbuds/Headphone Max 2 (1).jpg";
import headphoneMax2 from "../assets/images/Apple/Earbuds/Headphone Max 2 (2).jpg";
import headphoneMax3 from "../assets/images/Apple/Earbuds/Headphone Max 2 (3).jpg";
import airpodsPng from "../assets/images/Apple/Earbuds/pngtree-apple-airpods-pro-png-image_10477533.png";

// ================= APPLE SMARTWATCHES =================
import watchUltra from "../assets/images/Apple/Smartwatches/111832-watch-ultra-2.png";
import appleWatchNike from "../assets/images/Apple/Smartwatches/Apple Watch Nike.jpg";
import appleWatchSeries11 from "../assets/images/Apple/Smartwatches/Apple-Watch-Series-11-Workout-250909_inline.jpg.large.jpg";

// ================= SAMSUNG =================
import samsungS25 from "../assets/images/Samsung/Phones/Samsung Galaxy S25 + S25  Ultra in Silver Tones.png";
import samsungS24 from "../assets/images/Samsung/Phones/Samsung-Galaxy-S24-S24-Plus-S24-Ultra-Offizielle-Specs-und-Launchtermin-durch-geleaktes-Marketing-Material-bestaetigt.jpg";
import samsungS23 from "../assets/images/Samsung/Phones/Samsung-Galaxy- S23.webp";
import SamsungZFlip5 from "../assets/images/Samsung/Phones/Galaxy-Z-flip5.png";
import SamsungZFlip4 from "../assets/images/Samsung/Phones/Galaxy-Z-flip4.png";
import SamsungA30 from "../assets/images/Samsung/Phones/Samsung-A30.png";
import SamsungA50 from "../assets/images/Samsung/Phones/Samsung-A50.png";

// ================= OTHER PRODUCT IMAGES =================
import smartwatch from "../assets/images/smartwatch-removebg-preview.png";
import ipad from "../assets/images/ipad-removebg-preview.png";
import charger from "../assets/images/charger-removebg-preview.png";
import powerbank from "../assets/images/powerbank-removebg-preview.png";

import smart2 from "../assets/images/smart2-removebg-preview.png";
import smart3 from "../assets/images/smart3-removebg-preview.png";

 const products = {
    // ================= SMARTPHONES =================
    SmartPhones: [
      {
        image: iphone18,
        name: "iPhone 18 Pro Max 256GB A3473 LL/A eSIM Burgundy",
        price: "₦2,500,000",
        brand: "Apple",
      },
      {
        image: iphone17,
        name: "iPhone 17",
        price: "₦1,450,000",
        brand: "Apple",
      },
      {
        image: iphone16,
        name: "iPhone 16",
        price: "₦1,050,000",
        oldPrice: "₦1,150,000",
        brand: "Apple",
      },
      {
        image: iphone16pro,
        name: "iPhone 16 Pro",
        price: "₦1,400,000",
        oldPrice: "₦1,500,000",
        brand: "Apple",
      },
      {
        image: iphone15,
        name: "iPhone 15",
        price: "₦700,000",
        brand: "Apple",
      },
      {
        image: iphone14,
        name: "iPhone 14 Pro Max",
        price: "₦900,000",
        brand: "Apple",
      },
      {
        image: iphone13,
        name: "iPhone 13 Pro",
        price: "₦540,000",
        brand: "Apple",
      },
      {
        image: iphone12,
        name: "iPhone 12 Pro Max",
        price: "₦480,000",
        brand: "Apple",
      },
      {
        image:
          "https://www.phoneplacekenya.com/wp-content/uploads/2020/07/Apple-iPhone-12-Pro-a.jpg",
        name: "iPhone 12 Pro",
        price: "₦380,000",
        brand: "Apple",
      },
      {
        image: iphone11,
        name: "iPhone 11",
        price: "₦320,000",
        brand: "Apple",
      },
      {
        image: iphoneXsMax,
        name: "iPhone XS Max",
        price: "₦290,000",
        brand: "Apple",
      },
      {
        image: iphoneX,
        name: "iPhone X",
        price: "₦250,000",
        brand: "Apple",
      },
      {
        image: iphoneXr,
        name: "iPhone XR",
        price: "₦230,000",
        brand: "Apple",
      },

      // ================= SAMSUNG PHONES =================
      {
        image: samsungS25,
        name: "Samsung Galaxy S25 & S25 Ultra",
        price: "₦1,500,000",
        brand: "Samsung",
      },
      {
        image: samsungS24,
        name: "Samsung Galaxy S24 & S24 Ultra",
        price: "₦1,200,000",
        brand: "Samsung",
      },
      {
        image: samsungS23,
        name: "Samsung Galaxy S23",
        price: "₦850,000",
        brand: "Samsung",
      },
      {
        image: SamsungZFlip5,
        name: "Samsung Galaxy Z Flip5",
        price: "₦850,000",
        brand: "Samsung",
      },
      {
        image: SamsungZFlip4,
        name: "Samsung Galaxy Z Flip4",
        price: "₦700,000",
        brand: "Samsung",
      },
      {
        image: SamsungA30,
        name: "Samsung Galaxy A30",
        price: "₦180,000",
        brand: "Samsung",
      },
      {
        image: SamsungA50,
        name: "Samsung Galaxy A50",
        price: "₦220,000",
        brand: "Samsung",
      },
      {
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300",
        name: "Samsung Galaxy",
        price: "₦450,000",
        oldPrice: "₦500,000",
        brand: "Samsung",
      },
    ],

    // ================= EARBUDS AND HEADPHONES =================
    "Earbuds & HeadPhones": [
      {
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0fBS81cts_Qoi8COnOIFoxL-WPVG1MevjVgF3UfS5yw&s=10",
        name: "HeadPhone",
        price: "₦5,000",
        brand: "Samsung",
      },
      {
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBxzo5qplU2c_9wEF8c59wXPT1cfs9zg6TR_IG4F1MTg&s=10",
        name: "EarPiece",
        price: "₦1,000",
        brand: "Tecno",
      },
      {
        image: airpodsPro2,
        name: "AirPods Pro 2",
        price: "₦400,000",
        brand: "Apple",
      },
      {
        image: airpodsPro3,
        name: "AirPods Pro 3",
        price: "₦480,000",
        brand: "Apple",
      },
      {
        image: headphoneMax1,
        name: "Apple AirPods Max",
        price: "₦950,000",
        brand: "Apple",
      },
      {
        image: headphoneMax2,
        name: "Apple AirPods Max",
        price: "₦950,000",
        brand: "Apple",
      },
      {
        image: headphoneMax3,
        name: "Apple AirPods Max",
        price: "₦950,000",
        brand: "Apple",
      },
      {
        image: airpodsPng,
        name: "AirPods Pro",
        price: "₦300,000",
        brand: "Apple",
      },
    ],

    // ================= SMARTWATCHES =================
    Smartwatches: [
      {
        image: smart2,
        name: "Ultra Series Smartwatch",
        price: "₦15,000",
        brand: "Apple",
      },
      {
        image: smart3,
        name: "Rebel Cactus",
        price: "₦12,000",
        brand: "Samsung",
      },
      {
        image: smartwatch,
        name: "HD Display Smartwatch",
        price: "₦15,000",
        brand: "Oraimo",
      },
      {
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        name: "Minimalist Smartwatch",
        price: "₦18,000",
        brand: "Samsung",
      },
      {
        image: watchUltra,
        name: "Apple Watch Ultra 2",
        price: "₦580,000",
        brand: "Apple",
      },
      {
        image: appleWatchNike,
        name: "Apple Watch Nike",
        price: "₦200,000",
        brand: "Apple",
      },
      {
        image: appleWatchSeries11,
        name: "Apple Watch Series 11",
        price: "₦350,000",
        brand: "Apple",
      },
    ],

    // ================= TABLETS =================
    Tablets: [
      {
        image: ipad,
        name: "iPad",
        price: "₦35,000",
        brand: "Apple",
      },
      {
        image:
          "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
        name: "Apple iPad",
        price: "₦650,000",
        brand: "Apple",
      },
      {
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7fSMMkgLFHMR3Twqb-KTW7gsC7diFHvDoVoPPyvjeaA&s=10",
        name: "iPad 10th Generation",
        price: "₦300,000",
        brand: "Apple",
      },
      {
        image:
          "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600",
        name: "Apple iPad Mini",
        price: "₦350,000",
        brand: "Apple",
      },
    ],

    // ================= ACCESSORIES =================
    Accessories: [
      {
        image: charger,
        name: "Charger",
        price: "₦1,000",
        brand: "Samsung",
      },
      {
        image:
          "https://cdn-img.oraimo.com/fit-in/600x600/CI/product/2025/11/04/OCW-1111EL.png",
        name: "Oraimo Charger",
        price: "₦3,000",
        brand: "Oraimo",
      },
      {
        image: "https://m.media-amazon.com/images/I/51BAP2hTxJL.jpg",
        name: "Samsung Charger",
        price: "₦3,500",
        brand: "Samsung",
      },
      {
        image:
          "https://shop.landrover.co.uk/media/catalog/product/cache/38244231b37e0530de4a1f8846d67e2f/1/3/13ea3b5f90fa76d441b0ef5cf7f7702c.jpg",
        name: "Wireless RangeRover Charger",
        price: "₦15,000",
        brand: "Anker",
      },
    ],

    // ================= POWER BANKS =================
    "Power Bank": [
      {
        image: powerbank,
        name: "PowerBank",
        price: "₦10,000",
        brand: "Oraimo",
      },
      {
        image:
          "https://cdn-img.oraimo.com/fit-in/600x600/NG/product/2024/08/30/OPB-1201OPB-1201-680-1.png",
        name: "Oraimo PowerBank",
        price: "₦15,000",
        brand: "Oraimo",
      },
      {
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCu5Uk3XwwaM08_Pvy5PPHxqLrkvRGM3E175cEcr9NTQ&s=10",
        name: "Anker PowerCore",
        price: "₦25,000",
        brand: "Anker",
      },
      {
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_zHYhpdxJpdEsPVrDHOx2JdChaYqSbZWwMfNKgAYtjQ&s=10",
        name: "Oraimo PowerBank",
        price: "₦22,000",
        brand: "Oraimo",
      },
    ],
  };
function Products({
  selectedCategory,
  selectedBrand,
  addToCart,
  searchTerm,
  onSuggestionsChange,
}) {
 

  // ================= SEARCH SUGGESTIONS =================
  useEffect(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) {
      onSuggestionsChange([]);
      return;
    }

    const allProducts = Object.values(products).flat();

    const matchingProducts = allProducts.filter((product) => {
      return (
        product.name.toLowerCase().includes(search) ||
        product.brand.toLowerCase().includes(search)
      );
    });

    // Remove duplicate product names and show up to 6 suggestions
    const uniqueSuggestions = matchingProducts
      .filter(
        (product, index, array) =>
          array.findIndex(
            (item) =>
              item.name === product.name && item.brand === product.brand,
          ) === index,
      )
      .slice(0, 6);

    onSuggestionsChange(uniqueSuggestions);
  }, [searchTerm, onSuggestionsChange]);

  // ================= FILTER PRODUCTS =================
  const selectedProducts =
    selectedCategory && selectedBrand
      ? (products[selectedCategory] || []).filter(
          (product) => product.brand === selectedBrand,
        )
      : [];

  // ================= SEARCH PRODUCTS =================
  const allProducts = Object.values(products).flat();

  const searchResults = allProducts.filter((product) => {
    const search = searchTerm.trim().toLowerCase();

    return (
      product.name.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search)
    );
  });

  return (
    <section className="section container" id="products">
      {/* SEARCH RESULTS */}
      {searchTerm.trim() !== "" ? (
        <>
          <div className="section-heading">
            <div>
              <span className="head">Search Results</span>
              <h1 className="what">Results for "{searchTerm}"</h1>
            </div>
          </div>

          <div className="product-grid">
            {searchResults.length > 0 ? (
              searchResults.map((product, index) => (
                <div className="product-card" key={index}>
                  <span className="discount">Sale</span>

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

                      {product.oldPrice && <del>{product.oldPrice}</del>}
                    </div>

                    <div className="star">
                      <h4>★★★★★</h4>
                    </div>

                    <button
                      className="add-cart"
                      onClick={() => addToCart(product)}
                    >
                      <i className="bx bxs-cart"></i>
                      Add Cart
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No products found for "{searchTerm}".</p>
            )}
          </div>
        </>
      ) : (
        /* NORMAL CATEGORY AND BRAND PRODUCTS */
        selectedCategory &&
        selectedBrand && (
          <>
            <div className="section-heading">
              <div>
                <span className="head" data-aos="fade-down">
                  {selectedBrand}
                </span>

                <h1 className="what" data-aos="fade-up">
                  {selectedCategory} Products
                </h1>
              </div>
            </div>

            <div className="product-grid">
              {selectedProducts.length > 0 ? (
                selectedProducts.map((product, index) => (
                  <div className="product-card" key={index}>
                    <span className="discount">Sale</span>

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

                        {product.oldPrice && <del>{product.oldPrice}</del>}
                      </div>

                      <div className="star">
                        <h4>★★★★★</h4>
                      </div>

                      <button
                        className="add-cart"
                        onClick={() => addToCart(product)}
                      >
                        <i className="bx bxs-cart"></i>
                        Add Cart
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p>
                  No {selectedBrand} products available in this category yet.
                </p>
              )}
            </div>
          </>
        )
      )}
    </section>
  );
}

export default Products;
