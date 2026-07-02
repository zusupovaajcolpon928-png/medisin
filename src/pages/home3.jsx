import React, { useState } from "react";
import "./Home3.css";

import { category as categories } from "../data/categories";
import { brand as brands } from "../data/brands";
import products from "../data/product";
import blogs from "../data/blogs";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Home3() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedBrand, setSelectedBrand] = useState("All");

    const filteredProducts = products.filter((p) => {
        const categoryMatch =
            selectedCategory === "All" || p.category === selectedCategory;

        const brandMatch =
            selectedBrand === "All" || p.brand === selectedBrand;

        return categoryMatch && brandMatch;
    });

    return (
        <>
            <div className="banner">
                <div className="bannerText">
                    <h1>Products</h1>
                    <p>Home / Products</p>
                </div>
            </div>

            <div className="container">
                {/* SIDEBAR */}
                <div className="sidebar">
                    <h3>Category</h3>
                    {categories.map((cat) => (
                        <div
                            key={cat}
                            className={`item ${selectedCategory === cat ? "active" : ""}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </div>
                    ))}

                    <h3 style={{ marginTop: 20 }}>Brand</h3>
                    {brands.map((b) => (
                        <div
                            key={b}
                            className={`item ${selectedBrand === b ? "active" : ""}`}
                            onClick={() => setSelectedBrand(b)}
                        >
                            {b}
                        </div>
                    ))}
                </div>

                {/* PRODUCTS */}
                <div className="products">
                    <div className="grid">
                        {filteredProducts.map((p) => (
                            <div className="card" key={p.id}>
                                <img src={p.image} alt={p.name} />
                                <div className="info">
                                    <div className="title">{p.name}</div>
                                    <div className="price">PKR {p.price}</div>
                                    <button>Add to cart</button>
                                </div>
                            </div>
                        ))}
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