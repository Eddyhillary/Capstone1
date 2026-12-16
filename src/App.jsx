import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./assets/css/universal.css";

import FlashSales from "./components/FlashSales";
import BackToCategories from "./components/BackToCategories";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import About from "./components/About";
import Categories from "./components/Categories";
import Brands from "./components/Brands";
import Products from "./components/Products";
import Newsletter from "./components/Newsletter";
import Blog from "./components/Blog";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Support from "./components/Support";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");

  // Shopping cart state
  const [cartItems, setCartItems] = useState([]);

  // Add products to cart
  const addToCart = (product) => {
    setCartItems((previousItems) => {
      const existingProduct = previousItems.find(
        (item) => item.name === product.name && item.brand === product.brand
      );

      if (existingProduct) {
        return previousItems.map((item) =>
          item.name === product.name && item.brand === product.brand
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });
  };

  // Increase product quantity
  const increaseQuantity = (productName, productBrand) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.name === productName && item.brand === productBrand
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease product quantity
  const decreaseQuantity = (productName, productBrand) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.name === productName && item.brand === productBrand
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product from cart
  const removeFromCart = (productName, productBrand) => {
    setCartItems((previousItems) =>
      previousItems.filter(
        (item) =>
          !(item.name === productName && item.brand === productBrand)
      )
    );
  };

  // Calculate cart count
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate cart total
  const cartTotal = cartItems.reduce((total, item) => {
    const price = Number(String(item.price).replace(/[^\d.]/g, ""));
    return total + price * item.quantity;
  }, 0);

  const formattedTotal = `₦${cartTotal.toLocaleString("en-NG")}`;

  // Select a search suggestion
  const selectSuggestion = (productName) => {
    setSearchTerm(productName);
    setSearchSuggestions([]);

    setTimeout(() => {
      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
    });
  }, []);

  return (
    <div>
      <Header
        cartCount={cartCount}
        cartItems={cartItems}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        removeFromCart={removeFromCart}
        cartTotal={formattedTotal}
        onSearch={setSearchTerm}
        searchSuggestions={searchSuggestions}
        onSelectSuggestion={selectSuggestion}
      />

      <Hero />
      <Benefits />
      <About />

      <Categories
        setSelectedCategory={setSelectedCategory}
        setSelectedBrand={setSelectedBrand}
      />

      <Brands setSelectedBrand={setSelectedBrand} />

      <Products
        selectedCategory={selectedCategory}
        selectedBrand={selectedBrand}
        addToCart={addToCart}
        searchTerm={searchTerm}
        onSuggestionsChange={setSearchSuggestions}
      />

      <FlashSales addToCart={addToCart} />

      <BackToCategories
        setSelectedCategory={setSelectedCategory}
        setSelectedBrand={setSelectedBrand}
      />

      <Newsletter />
      <Blog />
      <Reviews />
      <Contact />
      <Support />
      <Footer />
    </div>
  );
}

export default App;