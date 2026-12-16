import { useState, useEffect, useRef } from "react";
import "../assets/css/header.css";
import Navbar from "./Navbar";

function Header({
  cartCount,
  cartItems = [],
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  cartTotal,
  searchTerm,
  onSearch,
  searchSuggestions = [],
  onSelectSuggestion,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Account states
  const [loginOpen, setLoginOpen] = useState(false);
  const [accountMode, setAccountMode] = useState("login");
  const [accountType, setAccountType] = useState("buyer");

  // Message popup state
  const [notification, setNotification] = useState(null);

  const searchBoxRef = useRef(null);

  // Close suggestions when clicking outside the search box
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Close account and notification popups with Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setNotification(null);
        setLoginOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Open account popup
  const openAccount = () => {
    setAccountMode("login");
    setLoginOpen(true);
  };

  // Close account popup
  const closeAccount = () => {
    setLoginOpen(false);
  };

  // Switch between login and registration
  const switchAccountMode = (mode) => {
    setAccountMode(mode);
  };

  // Show notification popup
  const showNotification = (title, message) => {
    setLoginOpen(false);

    setNotification({
      title,
      message,
    });
  };

  // Handle account form submission
  const handleAccountSubmit = (event) => {
    event.preventDefault();

    if (accountMode === "register") {
      if (accountType === "seller") {
        showNotification(
          "Seller Registration Submitted!",
          "Thank you for registering as a seller with GLOBAL VENTURES. Your account will require administrator approval before you can upload or sell products. Please wait for approval."
        );
      } else {
        showNotification(
          "Buyer Registration Submitted!",
          "Thank you for joining GLOBAL VENTURES. Your buyer account registration will be activated when we connect the backend."
        );
      }
    } else {
      showNotification(
        "Login",
        "Login will be activated when we connect the backend authentication."
      );
    }
  };

  // Close notification popup
  const closeNotification = () => {
    setNotification(null);
  };

  // Close mobile navigation
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Open checkout
  const openCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  // Scroll to search results
  const scrollToResults = () => {
    if (searchTerm.trim()) {
      setShowSuggestions(false);

      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Select a search suggestion
  const handleSuggestionClick = (productName) => {
    setShowSuggestions(false);
    onSelectSuggestion(productName);
  };

  // Order on WhatsApp
  const orderOnWhatsApp = () => {
    const message = cartItems
      .map(
        (item) =>
          `${item.name} - Quantity: ${item.quantity} - ${item.price}`
      )
      .join("\n");

    const whatsappMessage = `Hello, I want to place an order:\n\n${message}\n\nTotal: ${cartTotal}`;

    window.open(
      `https://wa.me/2348132652828?text=${encodeURIComponent(
        whatsappMessage
      )}`,
      "_blank"
    );
  };

  return (
    <header className="header">
      <div className="top-bar">
        We deliver Nationwide! Contact us Today.
      </div>

      <div className="top-header">
        <a href="#" className="logo">
          GLOBAL <span style={{ color: "var(--navy-blue)" }}>VENTURES</span>
        </a>

        {/* SEARCH BOX */}
        <div className="search-box" ref={searchBoxRef}>
          <input
            type="text"
            placeholder="What product do you want..."
            id="search"
            value={searchTerm}
            onFocus={() => setShowSuggestions(true)}
            onChange={(event) => {
              onSearch(event.target.value);
              setShowSuggestions(true);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                scrollToResults();
              }
            }}
          />

          <button type="button" onClick={scrollToResults}>
            <i className="bx bx-search"></i>
          </button>

          {/* SEARCH SUGGESTIONS */}
          {showSuggestions && searchSuggestions.length > 0 && (
            <div className="search-suggestions">
              {searchSuggestions.map((product, index) => (
                <button
                  type="button"
                  key={`${product.name}-${product.brand}-${index}`}
                  onClick={() => handleSuggestionClick(product.name)}
                >
                  <span>{product.name}</span>
                  <small>{product.brand}</small>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* NAVIGATION ICONS */}
        <div className="nav-icons">
          <div>
            <i
              className="bx bx-user"
              id="openForm"
              onClick={openAccount}
              role="button"
              tabIndex={0}
              aria-label="Open account"
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  openAccount();
                }
              }}
            ></i>
          </div>

          {/* SHOPPING CART */}
          <div
            className="cart"
            onClick={() => {
              setCartOpen(true);
              setCheckoutOpen(false);
            }}
          >
            <i className="bx bxs-cart"></i>
            <span id="cart-count">{cartCount}</span>
          </div>
        </div>

        {/* MOBILE MENU */}
        <button
          id="menu"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className="fas fa-bars"></i>
        </button>
      </div>

      {/* LOGIN AND REGISTRATION POPUP */}
      {loginOpen && (
        <div className="login-overlay" onClick={closeAccount}>
          <div
            className="login-box"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="close-login"
              onClick={closeAccount}
              aria-label="Close account form"
            >
              <i className="bx bx-x"></i>
            </button>

            <h2>
              {accountMode === "login"
                ? "WELCOME BACK"
                : "CREATE YOUR ACCOUNT"}
            </h2>

            <p className="account-intro">
              {accountMode === "login"
                ? "Login to your GLOBAL VENTURES account."
                : "Join GLOBAL VENTURES today."}
            </p>

            {/* ACCOUNT MODE BUTTONS */}
            <div className="account-tabs">
              <button
                type="button"
                className={accountMode === "login" ? "active" : ""}
                onClick={() => switchAccountMode("login")}
              >
                Login
              </button>

              <button
                type="button"
                className={accountMode === "register" ? "active" : ""}
                onClick={() => switchAccountMode("register")}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleAccountSubmit}>
              {/* REGISTRATION FIELDS */}
              {accountMode === "register" && (
                <>
                  {/* ACCOUNT TYPE */}
                  <div className="login-input">
                    <label htmlFor="account-type">Account Type</label>

                    <select
                      id="account-type"
                      value={accountType}
                      onChange={(event) =>
                        setAccountType(event.target.value)
                      }
                    >
                      <option value="buyer">Buyer Account</option>
                      <option value="seller">Seller Account</option>
                    </select>
                  </div>

                  {/* FULL NAME */}
                  <div className="login-input">
                    <label htmlFor="register-name">Full Name</label>
                    <input
                      type="text"
                      id="register-name"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  {/* PHONE NUMBER */}
                  <div className="login-input">
                    <label htmlFor="register-phone">Phone Number</label>
                    <input
                      type="tel"
                      id="register-phone"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                </>
              )}

              {/* EMAIL */}
              <div className="login-input">
                <label htmlFor="account-email">Email Address</label>
                <input
                  type="email"
                  id="account-email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="login-input">
                <label htmlFor="account-password">Password</label>
                <input
                  type="password"
                  id="account-password"
                  placeholder="Enter your password"
                  required
                  minLength="6"
                />
              </div>

              {/* CONFIRM PASSWORD */}
              {accountMode === "register" && (
                <div className="login-input">
                  <label htmlFor="confirm-password">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="confirm-password"
                    placeholder="Confirm your password"
                    required
                    minLength="6"
                  />
                </div>
              )}

              <button type="submit" className="login-submit">
                {accountMode === "login" ? "Login" : "Create Account"}
              </button>
            </form>

            <p className="account-switch">
              {accountMode === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() =>
                  switchAccountMode(
                    accountMode === "login" ? "register" : "login"
                  )
                }
              >
                {accountMode === "login" ? "Register here" : "Login here"}
              </button>
            </p>
          </div>
        </div>
      )}

      {/* REGISTRATION / LOGIN MESSAGE POPUP */}
      {notification && (
        <div
          className="notification-overlay"
          onClick={closeNotification}
        >
          <div
            className="notification-box"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notification-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="notification-icon">
              <i className="bx bx-check-circle"></i>
            </div>

            <h2 id="notification-title">{notification.title}</h2>

            <p>{notification.message}</p>

            <button
              type="button"
              className="notification-button"
              onClick={closeNotification}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* CART OVERLAY */}
      <div
        className={`cart-overlay ${
          cartOpen || checkoutOpen ? "active" : ""
        }`}
        onClick={() => {
          setCartOpen(false);
          setCheckoutOpen(false);
        }}
      ></div>

      {/* SHOPPING CART */}
      <div className={`cart-box ${cartOpen ? "active" : ""}`}>
        <div className="cart-header">
          <h2>
            Shopping <span>Cart</span>
          </h2>

          <button className="close-cart" onClick={() => setCartOpen(false)}>
            <i className="bx bx-x"></i>
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            cartItems.map((item, index) => (
              <div className="cart-item" key={index}>
                <div className="cart-item-info">
                  <h4>{item.name}</h4>

                  <p>{item.price}</p>

                  <div className="quantity-controls">
                    <button
                      onClick={() => decreaseQuantity(item.name, item.brand)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.name, item.brand)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-cart"
                  onClick={() => removeFromCart(item.name, item.brand)}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-bottom">
          <div className="cart-total">
            <h3>Total:</h3>
            <h3>{cartTotal}</h3>
          </div>

          <button
            className="checkout-btn"
            disabled={cartItems.length === 0}
            onClick={openCheckout}
          >
            Proceed to Check Out
          </button>

          <button
            className="whatsapp-btn"
            disabled={cartItems.length === 0}
            onClick={orderOnWhatsApp}
          >
            <i className="bx bxl-whatsapp"></i>
            Order on WhatsApp
          </button>
        </div>
      </div>

      {/* CHECKOUT PANEL */}
      <div className={`checkout-box ${checkoutOpen ? "active" : ""}`}>
        <div className="cart-header">
          <h2>
            Order <span>Summary</span>
          </h2>

          <button
            className="close-cart"
            onClick={() => setCheckoutOpen(false)}
          >
            <i className="bx bx-x"></i>
          </button>
        </div>

        <h3 className="checkout-title">Your Ordered Products</h3>

        <div className="checkout-products">
          {cartItems.map((item, index) => (
            <div className="checkout-item" key={index}>
              <img src={item.image} alt={item.name} />

              <div>
                <h4>{item.name}</h4>
                <p>{item.price}</p>
                <span>Quantity: {item.quantity}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-total">
          <h3>Total:</h3>
          <h3>{cartTotal}</h3>
        </div>

        <button
          className="whatsapp-btn"
          disabled={cartItems.length === 0}
          onClick={orderOnWhatsApp}
        >
          <i className="bx bxl-whatsapp"></i>
          Confirm Order on WhatsApp
        </button>

        <button
          className="back-cart-btn"
          onClick={() => {
            setCheckoutOpen(false);
            setCartOpen(true);
          }}
        >
          Back to Shopping Cart
        </button>
      </div>

      {/* NAVIGATION */}
      <Navbar menuOpen={menuOpen} closeMenu={closeMenu} />
    </header>
  );
}

export default Header;