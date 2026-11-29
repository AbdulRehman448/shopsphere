
"use client";

import { useState, useEffect } from "react";
import axios from "axios";

function Add() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [brand, setBrand] = useState("");
    const [stock, setStock] = useState("");
    const [discountPercentage, setDiscountPercentage] = useState("");
    const [image, setImage] = useState("");

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [notification, setNotification] = useState({
        type: "",
        message: ""
    });

    // Fetch product categories
    useEffect(() => {
        axios.get("https://dummyjson.com/products/category-list")
        .then((response) => {
            setCategories(response.data);
        })
        .catch((error) => {
            console.log("Error fetching categories:", error);
            setNotification({
                type: "error",
                message: "Unable to load product categories."
            });
        });
    }, []);

    // Original teacher-written POST approach — extended fields
    function AddProduct(e) {

        e.preventDefault();

        setLoading(true);
        setNotification({ type: "", message: "" });

        axios.post("https://dummyjson.com/products/add", {
            title: title,
            description: description,
            price: Number(price),
            category: category,
            brand: brand,
            stock: Number(stock),
            discountPercentage: Number(discountPercentage),
            thumbnail: image,
            images: image ? [image] : []
        })
        .then((response) => {

            console.log(response.data);

            setNotification({
                type: "success",
                message: "Product added successfully!"
            });

            setTitle("");
            setDescription("");
            setPrice("");
            setCategory("");
            setBrand("");
            setStock("");
            setDiscountPercentage("");
            setImage("");

        })
        .catch((error) => {

            console.log("Error adding product:", error);

            setNotification({
                type: "error",
                message: "Unable to add product. Please try again."
            });

        })
        .finally(() => {
            setLoading(false);
        });
    }

    return (
        <main className="add-page">

            <div className="add-page-header">
                <div>
                    <p className="add-eyebrow">PRODUCT MANAGEMENT</p>
                    <h1>Add New Product</h1>
                    <p className="add-page-description">
                        Enter the product information to add a new
                        item to your product catalogue.
                    </p>
                </div>

                <div className="add-page-number">
                    NEW PRODUCT
                </div>
            </div>

            <section className="add-form-card">

                <div className="add-form-heading">
                    <h2>Product Information</h2>
                    <p>Complete all required fields marked with *.</p>
                </div>

                {notification.message && (
                    <div className={`add-notification ${notification.type}`}>
                        {notification.message}
                    </div>
                )}

                <form onSubmit={AddProduct} className="add-product-form">

                    {/* Product Title */}
                    <div className="add-form-group">
                        <label htmlFor="product-title">
                            Product Title <span>*</span>
                        </label>

                        <input
                            id="product-title"
                            type="text"
                            placeholder="Enter product title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            maxLength={100}
                        />
                    </div>

                    {/* Product Brand */}
                    <div className="add-form-group">
                        <label htmlFor="product-brand">
                            Brand
                        </label>

                        <input
                            id="product-brand"
                            type="text"
                            placeholder="Enter brand name"
                            value={brand}
                            onChange={(e) => setBrand(e.target.value)}
                        />
                    </div>

                    {/* Description */}
                    <div className="add-form-group add-full-width">
                        <label htmlFor="product-description">
                            Description <span>*</span>
                        </label>

                        <textarea
                            id="product-description"
                            placeholder="Describe the product..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            rows={4}
                            maxLength={1000}
                        />
                    </div>

                    {/* Price */}
                    <div className="add-form-group">
                        <label htmlFor="product-price">
                            Product Price ($) <span>*</span>
                        </label>

                        <input
                            id="product-price"
                            type="number"
                            placeholder="0.00"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            min="0.01"
                            step="0.01"
                            required
                        />
                    </div>

                    {/* Category */}
                    <div className="add-form-group">
                        <label htmlFor="product-category">
                            Product Category <span>*</span>
                        </label>

                        <select
                            id="product-category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        >
                            <option value="">Select a category</option>

                            {categories.map((item) => (
                                <option key={item} value={item}>
                                    {item
                                        .split("-")
                                        .map((word) =>
                                            word.charAt(0).toUpperCase() +
                                            word.slice(1)
                                        )
                                        .join(" ")}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Stock */}
                    <div className="add-form-group">
                        <label htmlFor="product-stock">
                            Stock Quantity <span>*</span>
                        </label>

                        <input
                            id="product-stock"
                            type="number"
                            placeholder="Available quantity"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            min="0"
                            step="1"
                            required
                        />
                    </div>

                    {/* Discount */}
                    <div className="add-form-group">
                        <label htmlFor="product-discount">
                            Discount Percentage
                        </label>

                        <input
                            id="product-discount"
                            type="number"
                            placeholder="e.g. 10"
                            value={discountPercentage}
                            onChange={(e) => setDiscountPercentage(e.target.value)}
                            min="0"
                            max="100"
                            step="0.01"
                        />
                    </div>

                    {/* Image URL */}
                    <div className="add-form-group add-full-width">
                        <label htmlFor="product-image">
                            Product Image URL
                        </label>

                        <input
                            id="product-image"
                            type="url"
                            placeholder="https://example.com/product-image.jpg"
                            value={image}
                            onChange={(e) => setImage(e.target.value)}
                        />
                    </div>

                    {/* Image Preview */}
                    {image && (
                        <div className="add-image-preview add-full-width">
                            <p>Image Preview</p>

                            <img
                                src={image}
                                alt="Product preview"
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                                onLoad={(e) => {
                                    e.currentTarget.style.display = "block";
                                }}
                            />
                        </div>
                    )}

                    {/* Form Actions */}
                    <div className="add-form-actions add-full-width">

                        <button
                            type="button"
                            className="add-reset-button"
                            onClick={() => {
                                setTitle("");
                                setDescription("");
                                setPrice("");
                                setCategory("");
                                setBrand("");
                                setStock("");
                                setDiscountPercentage("");
                                setImage("");
                                setNotification({ type: "", message: "" });
                            }}
                        >
                            Clear Form
                        </button>

                        <button
                            type="submit"
                            className="add-submit-button"
                            disabled={loading}
                        >
                            {loading ? "Adding Product..." : "Add Product"}
                            {!loading && <span>→</span>}
                        </button>

                    </div>

                </form>

            </section>

            <p className="add-page-note">
                Product Management System · Full Stack Web Development Lab
            </p>

        </main>
    );
}

export default Add;
