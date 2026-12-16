import { useState } from "react";
import "../assets/css/seller-dashboard.css";

const categories = [
  "SmartPhones",
  "Earbuds & HeadPhones",
  "Smartwatches",
  "Tablets",
  "Accessories",
  "Power Bank",
];

function SellerDashboard({
  sellerProducts = [],
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  sellerStatus = "pending",
}) {
  const [productName, setProductName] = useState("");
  const [productImage, setProductImage] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");

  const [editingProduct, setEditingProduct] = useState(null);
  const [message, setMessage] = useState("");

  const isApproved = sellerStatus === "approved";

  // Read the selected image
  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProductImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  // Clear the form
  const resetForm = () => {
    setProductName("");
    setProductImage("");
    setCategory("");
    setBrand("");
    setDescription("");
    setPrice("");
    setStockQuantity("");
    setEditingProduct(null);
  };

  // Add or update a product
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isApproved) {
      setMessage("Your seller account has not been approved yet.");
      return;
    }

    if (
      !productName ||
      !productImage ||
      !category ||
      !brand ||
      !description ||
      !price ||
      stockQuantity === ""
    ) {
      setMessage("Please complete all product fields.");
      return;
    }

    const productDetails = {
      name: productName,
      image: productImage,
      category,
      brand,
      description,
      price: `₦${Number(price).toLocaleString("en-NG")}`,
      stockQuantity: Number(stockQuantity),
    };

    if (editingProduct) {
      onUpdateProduct({
        ...editingProduct,
        ...productDetails,
      });

      setMessage("Product updated successfully.");
    } else {
      onAddProduct({
        id: crypto.randomUUID(),
        ...productDetails,
      });

      setMessage("Product added successfully.");
    }

    resetForm();
  };

  // Load a product into the form for editing
  const handleEdit = (product) => {
    setEditingProduct(product);
    setProductName(product.name);
    setProductImage(product.image);
    setCategory(product.category);
    setBrand(product.brand);
    setDescription(product.description);
    setPrice(String(product.price).replace(/[^\d.]/g, ""));
    setStockQuantity(String(product.stockQuantity));
    setMessage("");
  };

  // Remove a product
  const handleDelete = (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this product?"
    );

    if (confirmDelete) {
      onDeleteProduct(productId);
      setMessage("Product removed successfully.");
    }
  };

  return (
    <section className="seller-dashboard">
      <div className="seller-dashboard-header">
        <div>
          <h2>Seller Dashboard</h2>
          <p>Manage your products and available stock.</p>
        </div>

        <span className={`seller-status ${sellerStatus}`}>
          {sellerStatus === "approved"
            ? "Approved Seller"
            : sellerStatus === "rejected"
              ? "Application Rejected"
              : "Awaiting Approval"}
        </span>
      </div>

      {!isApproved && (
        <div className="seller-approval-notice">
          <i className="bx bx-lock-alt"></i>

          <div>
            <h3>Seller Approval Required</h3>

            <p>
              Your seller account must be approved by GLOBAL VENTURES
              administration before you can add, edit, or sell products.
              Please wait for administrator approval.
            </p>
          </div>
        </div>
      )}

      <div className="seller-dashboard-content">
        {/* PRODUCT FORM */}

        <div className="seller-form-container">
          <h3>
            {editingProduct ? "Edit Product" : "Add New Product"}
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="seller-form-group">
              <label>Product Name</label>

              <input
                type="text"
                placeholder="Enter product name"
                value={productName}
                onChange={(event) => setProductName(event.target.value)}
                disabled={!isApproved}
              />
            </div>

            <div className="seller-form-group">
              <label>Product Image</label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={!isApproved}
              />

              {productImage && (
                <img
                  src={productImage}
                  alt="Product preview"
                  className="seller-image-preview"
                />
              )}
            </div>

            <div className="seller-form-group">
              <label>Category</label>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                disabled={!isApproved}
              >
                <option value="">Select category</option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="seller-form-group">
              <label>Brand</label>

              <input
                type="text"
                placeholder="Enter product brand"
                value={brand}
                onChange={(event) => setBrand(event.target.value)}
                disabled={!isApproved}
              />
            </div>

            <div className="seller-form-group">
              <label>Product Description</label>

              <textarea
                placeholder="Describe your product"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                disabled={!isApproved}
              ></textarea>
            </div>

            <div className="seller-form-group">
              <label>Price (₦)</label>

              <input
                type="number"
                min="0"
                placeholder="Enter price"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                disabled={!isApproved}
              />
            </div>

            <div className="seller-form-group">
              <label>Available Stock Quantity</label>

              <input
                type="number"
                min="0"
                placeholder="Enter available quantity"
                value={stockQuantity}
                onChange={(event) => setStockQuantity(event.target.value)}
                disabled={!isApproved}
              />
            </div>

            <button
              type="submit"
              className="seller-submit-button"
              disabled={!isApproved}
            >
              {editingProduct ? "Update Product" : "Add Product"}
            </button>

            {editingProduct && (
              <button
                type="button"
                className="seller-cancel-button"
                onClick={resetForm}
              >
                Cancel Editing
              </button>
            )}

            {message && <p className="seller-message">{message}</p>}
          </form>
        </div>

        {/* PRODUCT INVENTORY */}

        <div className="seller-inventory">
          <h3>My Products</h3>

          {sellerProducts.length === 0 ? (
            <p className="seller-empty-message">
              You have not added any products yet.
            </p>
          ) : (
            <div className="seller-product-list">
              {sellerProducts.map((product) => (
                <div className="seller-product-card" key={product.id}>
                  <img src={product.image} alt={product.name} />

                  <div className="seller-product-details">
                    <h4>{product.name}</h4>

                    <p>{product.brand}</p>

                    <p>{product.price}</p>

                    <p>
                      Stock: {product.stockQuantity}
                    </p>

                    <span
                      className={
                        product.stockQuantity > 0
                          ? "seller-in-stock"
                          : "seller-out-of-stock"
                      }
                    >
                      {product.stockQuantity > 0
                        ? "In Stock"
                        : "Out of Stock"}
                    </span>

                    <div className="seller-product-actions">
                      <button
                        type="button"
                        onClick={() => handleEdit(product)}
                        disabled={!isApproved}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(product.id)}
                        disabled={!isApproved}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default SellerDashboard;