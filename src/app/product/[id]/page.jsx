
"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  // Original teacher-written GET request — preserved
  useEffect(() => {
    if (!id) return;

    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.error("Failed to fetch product:", error);
      });
  }, [id]);

  if (!product) {
    return <h2 className="loading-text">Loading...</h2>;
  }

  const productImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail];

  return (
    <main className="details-container">

      <div className="details-breadcrumb">
        <Link href="/">Products</Link>
        <span>/</span>
        <span>{product.title}</span>
      </div>

      <div className="details-main">

        {/* Product Images */}
        <section className="details-gallery">
          <div className="details-image-grid">
            {productImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.title} ${index + 1}`}
                className="details-image"
              />
            ))}
          </div>
        </section>

        {/* Main Product Information */}
        <section className="details-information">

          <p className="details-category">
            {product.category}
          </p>

          <h1 className="details-title">
            {product.title}
          </h1>

          <p className="details-brand">
            Brand: {product.brand || "Not specified"}
          </p>

          <div className="details-rating">
            <span>★ {product.rating ?? "N/A"}</span>
            <span>Rating</span>
          </div>

          <p className="details-description">
            {product.description}
          </p>

          <div className="details-pricing">
            <h2>${product.price}</h2>

            {product.discountPercentage != null && (
              <span>
                {product.discountPercentage}% discount
              </span>
            )}
          </div>

          <div className="details-stock">
            <span>
              Availability:{" "}
              {product.availabilityStatus || "Not specified"}
            </span>

            <span>
              Stock: {product.stock ?? "Not specified"}
            </span>
          </div>

          <div className="details-actions">
            <Link
              href={`/product/${product.id}/edit`}
              className="details-edit-button"
            >
              Edit Product
            </Link>

            <Link href="/" className="details-back-button">
              Back to Products
            </Link>
          </div>

        </section>
      </div>

      {/* Additional Product Information */}
      <section className="details-extra">

        <h2>Product Specifications</h2>

        <div className="details-specifications">

          <div className="specification-item">
            <span>Product ID</span>
            <strong>{product.id}</strong>
          </div>

          <div className="specification-item">
            <span>SKU</span>
            <strong>{product.sku || "Not available"}</strong>
          </div>

          <div className="specification-item">
            <span>Category</span>
            <strong>{product.category || "Not available"}</strong>
          </div>

          <div className="specification-item">
            <span>Brand</span>
            <strong>{product.brand || "Not specified"}</strong>
          </div>

          <div className="specification-item">
            <span>Weight</span>
            <strong>
              {product.weight != null
                ? `${product.weight} kg`
                : "Not available"}
            </strong>
          </div>

          <div className="specification-item">
            <span>Dimensions</span>
            <strong>
              {product.dimensions
                ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth}`
                : "Not available"}
            </strong>
          </div>

          <div className="specification-item">
            <span>Minimum Order Quantity</span>
            <strong>
              {product.minimumOrderQuantity ?? "Not available"}
            </strong>
          </div>

          <div className="specification-item">
            <span>Return Policy</span>
            <strong>
              {product.returnPolicy || "Not available"}
            </strong>
          </div>

        </div>

      </section>

      {/* Delivery and Warranty */}
      <section className="details-extra">

        <h2>Delivery & Warranty</h2>

        <div className="details-service-grid">

          <div className="service-item">
            <h3>Shipping Information</h3>
            <p>
              {product.shippingInformation || "Not available"}
            </p>
          </div>

          <div className="service-item">
            <h3>Warranty Information</h3>
            <p>
              {product.warrantyInformation || "Not available"}
            </p>
          </div>

        </div>

      </section>

      {/* Customer Reviews */}
      <section className="details-extra">

        <h2>Customer Reviews</h2>

        {product.reviews && product.reviews.length > 0 ? (

          <div className="details-reviews">

            {product.reviews.map((review, index) => (

              <div className="review-item" key={index}>

                <div className="review-header">
                  <strong>{review.reviewerName}</strong>
                  <span>★ {review.rating}/5</span>
                </div>

                <p>{review.comment}</p>

                <small>
                  {review.date
                    ? new Date(review.date).toLocaleDateString()
                    : ""}
                </small>

              </div>

            ))}

          </div>

        ) : (

          <p>No customer reviews available.</p>

        )}

      </section>

      <div className="details-bottom-link">
        <Link href="/">← Return to All Products</Link>
      </div>

    </main>
  );
}

export default ProductDetails;
