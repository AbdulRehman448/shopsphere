
"use client";

import axios from "axios";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";

function ProductList() {
  const [products, setProducts] = useState([]);

  // Catalogue functionality
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  // Loading, error, and delete states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const productsPerPage = 8;

  // Fetch all products
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products?limit=0")
      .then((response) => {
        setProducts(response.data.products);
        console.log("First product image:", response.data.products[0]?.thumbnail);
      })
      .catch((error) => {
        console.log("Error fetching products:", error);
        setError("Unable to load products. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Fetch product categories
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products/category-list")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.log("Error fetching categories:", error);
      });
  }, []);

  // Delete product
  function deleteProduct(productId) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    setDeletingId(productId);

    axios
      .delete(`https://dummyjson.com/products/${productId}`)
      .then((response) => {
        console.log(response.data);

        setProducts((previousProducts) =>
          previousProducts.filter(
            (product) => product.id !== productId
          )
        );

        alert("Product Deleted Successfully!");
      })
      .catch((error) => {
        console.log("Error deleting product:", error);
        alert("Error deleting product!");
      })
      .finally(() => {
        setDeletingId(null);
      });
  }

  // Search, filter, and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search by product name
    if (searchTerm.trim() !== "") {
      result = result.filter((product) =>
        product.title
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Sort products
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, searchTerm, selectedCategory, sortBy]);

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  // Keep current page valid when products are deleted or filtered
  useEffect(() => {
    if (totalPages === 0) {
      setCurrentPage(1);
    } else if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // Reset filters
  function resetFilters() {
    setSearchTerm("");
    setSelectedCategory("all");
    setSortBy("default");
    setCurrentPage(1);
  }

  // Loading state
  if (loading) {
    return (
      <div className="page-container" id="products">
        <div className="catalogue-status">
          <div className="catalogue-loader"></div>
          <h3>Loading products</h3>
          <p>Please wait while we retrieve the product catalogue.</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="page-container" id="products">
        <div className="catalogue-status catalogue-error">
          <h3>Unable to load products</h3>
          <p>{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="catalogue-reset-btn"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" id="products">

      {/* Catalogue Header */}
      <div className="catalogue-header">
        <div>
          <p className="catalogue-eyebrow">PRODUCT MANAGEMENT</p>
          <h1 className="page-title">Product Catalogue</h1>
          <p className="catalogue-description">
            Browse, inspect, and manage your product inventory.
          </p>
        </div>

        <Link href="/add" className="catalogue-add-btn">
          + Add Product
        </Link>
      </div>

      {/* Search, Filter and Sorting */}
      <div className="catalogue-controls">

        <input
          type="text"
          placeholder="Search products by name..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="catalogue-search"
        />

        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setCurrentPage(1);
          }}
          className="catalogue-select"
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category
                .split("-")
                .map((word) =>
                  word.charAt(0).toUpperCase() + word.slice(1)
                )
                .join(" ")}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setCurrentPage(1);
          }}
          className="catalogue-select"
        >
          <option value="default">Default Sorting</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating: Highest First</option>
        </select>

        <button
          type="button"
          onClick={resetFilters}
          className="catalogue-reset-btn"
        >
          Reset Filters
        </button>

      </div>

      {/* Product Count */}
      <div className="catalogue-summary">
        <p>
          Showing{" "}
          {filteredProducts.length === 0 ? 0 : startIndex + 1}
          {" - "}
          {Math.min(
            startIndex + productsPerPage,
            filteredProducts.length
          )}
          {" of "}
          {filteredProducts.length} products
        </p>
      </div>

      {/* Product Grid */}
      {currentProducts.length > 0 ? (

        <div className="catalogue-grid">

          {currentProducts.map((product) => (

            <article key={product.id} className="catalogue-card">

              {/* Product Image */}
              <Link
                href={`/product/${product.id}`}
                className="catalogue-image-area"
              >
                <img
                  src={
                    product.thumbnail ||
                    product.images?.[0] ||
                    " "
                  }
                  alt={product.title}
                  className="catalogue-product-image"
                />

                {product.discountPercentage > 0 && (
                  <span className="catalogue-discount">
                    {Math.round(product.discountPercentage)}% OFF
                  </span>
                )}
              </Link>

              {/* Product Information */}
              <div className="catalogue-card-content">

                <div className="catalogue-card-meta">
                  <span className="catalogue-category">
                    {product.category?.replaceAll("-", " ")}
                  </span>

                  {product.brand && (
                    <span className="catalogue-brand">
                      {product.brand}
                    </span>
                  )}
                </div>

                <h3 className="catalogue-product-title">
                  {product.title}
                </h3>

                <div className="catalogue-price-row">
                  <span className="catalogue-product-price">
                    ${Number(product.price).toFixed(2)}
                  </span>

                  {product.discountPercentage > 0 && (
                    <span className="catalogue-original-price">
                      $
                      {(
                        product.price /
                        (1 - product.discountPercentage / 100)
                      ).toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="catalogue-product-stats">
                  <span>
                    <strong>Rating</strong>
                    {Number(product.rating || 0).toFixed(1)} / 5
                  </span>

                  <span>
                    <strong>Stock</strong>
                    {product.stock ?? "N/A"}
                  </span>
                </div>

                <div className="catalogue-stock-status">
                  {product.stock > 0 ? (
                    <span className="stock-available">
                      In Stock
                    </span>
                  ) : (
                    <span className="stock-unavailable">
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Product Actions */}
                <div className="catalogue-card-actions">

                  <Link
                    href={`/product/${product.id}`}
                    className="catalogue-view-btn"
                  >
                    View Details
                  </Link>

                  <div className="catalogue-secondary-actions">

                    <Link
                      href={`/product/${product.id}/edit`}
                      className="catalogue-edit-btn"
                    >
                      Edit
                    </Link>

                    <button
                      type="button"
                      className="catalogue-delete-btn"
                      disabled={deletingId === product.id}
                      onClick={() => deleteProduct(product.id)}
                    >
                      {deletingId === product.id
                        ? "Deleting..."
                        : "Delete"}
                    </button>

                  </div>

                </div>

              </div>

            </article>

          ))}

        </div>

      ) : (

        <div className="catalogue-empty">
          <h3>No products found</h3>
          <p>
            Try changing your search term or selecting a different category.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="catalogue-reset-btn"
          >
            Clear Filters
          </button>
        </div>

      )}

      {/* Pagination */}
      {totalPages > 1 && (

        <div className="catalogue-pagination">

          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (

            <button
              type="button"
              key={page}
              className={currentPage === page ? "active-page" : ""}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>

          ))}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>

        </div>

      )}

    </div>
  );
}

export default ProductList;
