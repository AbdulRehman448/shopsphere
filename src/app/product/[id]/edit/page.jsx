
"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "next/navigation";

function Edit() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [brand, setBrand] = useState("");
    const [stock, setStock] = useState("");
    const [discountPercentage, setDiscountPercentage] = useState("");
    const [image, setImage] = useState("");

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [notification, setNotification] = useState(null);
    const [imageError, setImageError] = useState(false);

    const { id } = useParams();

    // Fetch the selected product
    useEffect(() => {
        axios.get(`https://dummyjson.com/products/${id}`)
            .then((response) => {
                const product = response.data;

                setTitle(product.title || "");
                setDescription(product.description || "");
                setPrice(product.price ?? "");
                setCategory(product.category || "");
                setBrand(product.brand || "");
                setStock(product.stock ?? "");
                setDiscountPercentage(product.discountPercentage ?? "");
                setImage(product.thumbnail || "");
            })
            .catch((error) => {
                console.log("Error fetching product:", error);
                setNotification({
                    type: "error",
                    message: "Unable to load product details."
                });
            })
            .finally(() => {
                setLoading(false);
            });

        // Fetch available categories
        axios.get("https://dummyjson.com/products/category-list")
            .then((response) => {
                setCategories(response.data);
            })
            .catch((error) => {
                console.log("Error fetching categories:", error);
            });

    }, [id]);

    // Update product
    function updateProduct(e) {
        e.preventDefault();

        setUpdating(true);
        setNotification(null);

        axios.put(`https://dummyjson.com/products/${id}`, {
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
                message: "Product updated successfully!"
            });
        })
        .catch((error) => {
            console.log("Error updating product:", error);

            setNotification({
                type: "error",
                message: "Unable to update product. Please try again."
            });
        })
        .finally(() => {
            setUpdating(false);
        });
    }

    if (loading) {
        return (
            <main className="add-page">
                <div className="add-form-card">
                    <p>Loading product details...</p>
                </div>
            </main>
        );
    }

    return (
        <main className="add-page">
            <div className="add-page-header">
                <div>
                    <p className="add-eyebrow">PRODUCT MANAGEMENT</p>
                    <h1>Edit Product</h1>
                    <p>Update the information and details of this product.</p>
                </div>
            </div>

            <div className="add-form-card">

                {notification && (
                    <div className={`add-notification ${notification.type}`}>
                        {notification.message}
                    </div>
                )}

                <form onSubmit={updateProduct} className="add-product-form">

                    <div className="add-form-group">
                        <label>Product Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter product title"
                            required
                        />
                    </div>

                    <div className="add-form-group">
                        <label>Brand</label>
                        <input
                            type="text"
                            value={brand}
                            onChange={(e) => setBrand(e.target.value)}
                            placeholder="Enter brand name"
                        />
                    </div>

                    <div className="add-form-group add-full-width">
                        <label>Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter product description"
                            required
                        />
                    </div>

                    <div className="add-form-group">
                        <label>Price ($)</label>
                        <input
                            type="number"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            min="0.01"
                            step="0.01"
                            required
                        />
                    </div>

                    <div className="add-form-group">
                        <label>Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        >
                            <option value="">Select category</option>
                            {categories.map((item) => (
                                <option key={item} value={item}>
                                    {item.replaceAll("-", " ").replace(/\b\w/g, (char) => char.toUpperCase())}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="add-form-group">
                        <label>Stock</label>
                        <input
                            type="number"
                            value={stock}
                            onChange={(e) => setStock(e.target.value)}
                            min="0"
                            step="1"
                            required
                        />
                    </div>

                    <div className="add-form-group">
                        <label>Discount Percentage (%)</label>
                        <input
                            type="number"
                            value={discountPercentage}
                            onChange={(e) => setDiscountPercentage(e.target.value)}
                            min="0"
                            max="100"
                            step="0.01"
                        />
                    </div>

                    <div className="add-form-group add-full-width">
                        <label>Product Image URL</label>
                        <input
                            type="url"
                            value={image}
                            onChange={(e) => {
                                setImage(e.target.value);
                                setImageError(false);
                            }}
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>

                    {image && !imageError && (
                        <div className="add-image-preview add-full-width">
                            <p>Image Preview</p>
                            <img
                                src={image}
                                alt="Product preview"
                                onError={() => setImageError(true)}
                            />
                        </div>
                    )}

                    <div className="add-form-actions add-full-width">
                        <button
                            type="submit"
                            className="add-submit-button"
                            disabled={updating}
                        >
                            {updating ? "Updating Product..." : "Save Changes"}
                        </button>
                    </div>

                </form>
            </div>
        </main>
    );
}

export default Edit;
