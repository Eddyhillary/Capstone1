import "../assets/css/BackToCategories.css";

function BackToCategories({ setSelectedCategory, setSelectedBrand }) {
  function goToCategories() {
    // Close the currently selected category and brand
    setSelectedCategory("");
    setSelectedBrand("");

    // Return to the Categories section
    document.getElementById("categories").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <button
      className="back-to-categories"
      onClick={goToCategories}
      title="Back to Categories"
      aria-label="Back to Categories"
    >
      <i className="bx bx-up-arrow-alt"></i>
    </button>
  );
}

export default BackToCategories;