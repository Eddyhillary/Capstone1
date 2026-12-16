import "../assets/css/navbar.css";

function Navbar({ menuOpen, closeMenu }) {
  // Handle navigation link clicks
  const handleNavigation = (event, sectionId) => {
    event.preventDefault();

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      window.history.pushState(null, "", `#${sectionId}`);
    }

    // Close the mobile navigation
    closeMenu();
  };

  return (
    <nav className={`nav ${menuOpen ? "active" : ""}`}>
      <a href="#home" onClick={(event) => handleNavigation(event, "home")}>
        Home
      </a>

      <a href="#about" onClick={(event) => handleNavigation(event, "about")}>
        About
      </a>

      <a
        href="#categories"
        onClick={(event) => handleNavigation(event, "categories")}
      >
        Categories
      </a>

      <a href="#brand" onClick={(event) => handleNavigation(event, "brand")}>
        Brand
      </a>

      <a
        href="#flashsales"
        onClick={(event) => handleNavigation(event, "flashsales")}
      >
        FlashSales
      </a>

      <a href="#blog" onClick={(event) => handleNavigation(event, "blog")}>
        Blog
      </a>

      <a
        href="#contact"
        onClick={(event) => handleNavigation(event, "contact")}
      >
        Contact
      </a>
    </nav>
  );
}

export default Navbar;