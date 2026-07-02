import React, { useMemo, useState } from "react";
import "./home2.css";

import products from "../data/product";
import categoryOptions from "../data/categories";
import brandOptions from "../data/brands";

import {
    FaSearch,
    FaShoppingCart,
    FaStar,
    FaHeart,
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
} from "react-icons/fa";

import blogs from "../data/blogs";

const normalize = (value) => String(value ?? "").trim().toLowerCase();

export default function Home2() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedBrand, setSelectedBrand] = useState("All");
    const [sort, setSort] = useState("featured");

    const categories = Array.isArray(categoryOptions)
        ? categoryOptions.map((item) => (typeof item === "string" ? item : item.name))
        : [];

    const brands = Array.isArray(brandOptions)
        ? brandOptions.map((item) => (typeof item === "string" ? item : item.name))
        : [];

    const filteredProducts = useMemo(() => {
        let data = [...products];

        if (selectedCategory !== "All") {
            data = data.filter((item) =>
                normalize(item.category || item.categoryName || item.type) === normalize(selectedCategory)
            );
        }

        if (selectedBrand !== "All") {
            data = data.filter((item) =>
                normalize(item.brand || item.brandName) === normalize(selectedBrand)
            );
        }

        switch (sort) {
            case "low":
                data.sort((a, b) => a.price - b.price);
                break;

            case "high":
                data.sort((a, b) => b.price - a.price);
                break;

            case "name":
                data.sort((a, b) => a.name.localeCompare(b.name));
                break;

            default:
                break;
        }

        return data;
    }, [selectedCategory, selectedBrand, sort]);

    return (
        <>
            <div className="productsPage">
                <div className="banner">
                    <div className="bannerText">
                        <h1>Products</h1>
                        <p>Home / Products</p>
                    </div>
                </div>

                <div className="productsContainer">
                    <div className="sidebar">
                        <div className="searchBox">
                            <input type="text" placeholder="Search..." />
                            <button>
                                <FaSearch />
                            </button>
                        </div>

                        <div className="filterBox">
                            <h3>Category</h3>

                            <label className="radioItem">
                                <input
                                    type="radio"
                                    checked={selectedCategory === "All"}
                                    onChange={() => setSelectedCategory("All")}
                                />
                                All
                            </label>

                            {categories.map((item) => (
                                <label key={item} className="radioItem">
                                    <input
                                        type="radio"
                                        checked={selectedCategory === item}
                                        onChange={() => setSelectedCategory(item)}
                                    />
                                    {item}
                                </label>
                            ))}
                        </div>

                        <div className="filterBox">
                            <h3>Brand</h3>

                            <label className="radioItem">
                                <input
                                    type="radio"
                                    checked={selectedBrand === "All"}
                                    onChange={() => setSelectedBrand("All")}
                                />
                                All
                            </label>

                            {brands.map((item) => (
                                <label key={item} className="radioItem">
                                    <input
                                        type="radio"
                                        checked={selectedBrand === item}
                                        onChange={() => setSelectedBrand(item)}
                                    />
                                    {item}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="content">
                        <div className="topBar">
                            <h2>{filteredProducts.length} Products</h2>

                            <select value={sort} onChange={(e) => setSort(e.target.value)}>
                                <option value="featured">Featured</option>
                                <option value="name">Name A-Z</option>
                                <option value="low">Price Low to High</option>
                                <option value="high">Price High to Low</option>
                            </select>
                        </div>

                        <div className="productsGrid">
                            {filteredProducts.map((item) => (
                                <div className="productCard" key={item.id}>
                                    <div className="productImage">
                                        <img src={item.image} alt={item.name} />

                                        <div className="productIcons">
                                            <button>
                                                <FaHeart />
                                            </button>
                                            <button>
                                                <FaShoppingCart />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="productInfo">
                                        <span className="brandName">{item.brand || "No brand"}</span>
                                        <h3>{item.name}</h3>
                                        <p className="categoryName">{item.category || "Uncategorized"}</p>

                                        <div className="rating">
                                            <FaStar />
                                            <FaStar />
                                            <FaStar />
                                            <FaStar />
                                            <FaStar />
                                        </div>

                                        <div className="price">${item.price}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <section className="latestBlogs">

                <div className="container">

                    <div className="titleRow">

                        <div>

                            <h2>

                                Latest Articles & Blogs

                            </h2>

                            <p>

                                Get up-to-date on our latest health updates

                            </p>

                        </div>

                        <button className="viewBlogs">

                            View Blogs

                        </button>

                    </div>

                    <div className="blogGrid">

                        {blogs.slice(0, 5).map((item) => (

                            <div
                                className="blogCard"
                                key={item.id}
                            >

                                <div className="blogImage">

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                    />

                                </div>

                                <h4>

                                    {item.title}

                                </h4>

                                <button className="readMore">

                                    <span>+</span>

                                    Read More

                                </button>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* ================= NEWSLETTER ================= */}

            <section className="newsletter">

                <div className="container">

                    <div className="newsletterBox">

                        <h2>

                            Join Our Newsletter

                        </h2>

                        <p>

                            Join over half a million vitamin lovers and get our latest deals, articles and exclusive offers.

                        </p>

                        <div className="newsletterForm">

                            <input
                                type="email"
                                placeholder="example@example.com"
                            />

                            <button>

                                Subscribe

                            </button>

                        </div>

                    </div>

                </div>

            </section>



            {/* ================= FOOTER ================= */}

            <footer className="footer">

                <div className="container">

                    <div className="footerTop">

                        <div className="footerLogo">

                            <h2>

                                <span className="green">Serene</span>Shop

                            </h2>

                            <p>

                                We provide premium quality products with fast delivery
                                and the best customer support.

                            </p>

                            <div className="socials">

                                <a href="#">

                                    <FaFacebookF />

                                </a>

                                <a href="#">

                                    <FaInstagram />

                                </a>

                                <a href="#">

                                    <FaTwitter />

                                </a>

                                <a href="#">

                                    <FaLinkedinIn />

                                </a>

                            </div>

                        </div>

                        <div className="footerLinks">

                            <h3>

                                Who We Are

                            </h3>

                            <a href="#">

                                About Us

                            </a>

                            <a href="#">

                                Contact Us

                            </a>

                            <a href="#">

                                Careers

                            </a>

                            <a href="#">

                                Blogs

                            </a>

                        </div>

                        <div className="footerLinks">

                            <h3>

                                Categories

                            </h3>

                            <a href="#">

                                Sports

                            </a>

                            <a href="#">

                                Electronics

                            </a>

                            <a href="#">

                                Fashion

                            </a>

                            <a href="#">

                                Grocery

                            </a>

                        </div>

                        <div className="footerLinks">

                            <h3>

                                Support

                            </h3>

                            <a href="#">

                                Privacy Policy

                            </a>

                            <a href="#">

                                Terms & Conditions

                            </a>

                            <a href="#">

                                Refund Policy

                            </a>

                            <a href="#">

                                FAQ

                            </a>

                        </div>

                    </div>

                    <div className="footerBottom">

                        <p>

                            © 2025 SereneShop. All Rights Reserved.

                        </p>

                        <div className="payments">

                            <img src="/images/visa.png" alt="" />

                            <img src="/images/mastercard.png" alt="" />

                            <img src="/images/paypal.png" alt="" />

                            <img src="/images/applepay.png" alt="" />

                        </div>

                    </div>

                </div>


            </footer>
        </>
    );
}