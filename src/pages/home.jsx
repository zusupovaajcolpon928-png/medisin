import React, { useState } from "react";
import "./home.css";

import products from "../data/product";
import categories from "../data/categories";
import brands from "../data/brands";
import blogs from "../data/blogs";

import {
    FaSearch,
    FaShoppingCart,
    FaUser,
    FaPhoneAlt,
    FaHeart,
    FaStar,
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaBars,
    FaChevronRight
} from "react-icons/fa";

export default function Home() {

    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProducts =
        activeCategory === "All"
            ? products
            : products.filter(
                (item) => item.category === activeCategory
            );

    return (
        <>

            {/* ================= HEADER ================= */}

            <header className="topHeader" id="top">

                <div className="container">

                    <a href="#top" className="logo">

                        <img
                            src="/images/logo.png"
                            alt="Logo"
                        />

                    </a>

                    <div className="searchBox">

                        <input
                            type="text"
                            placeholder="Search medicines..."
                        />

                        <button>

                            <FaSearch />

                        </button>

                    </div>

                    <div className="headerIcons">

                        <div className="headerItem">

                            <FaUser />

                            <span>Account</span>

                        </div>

                        <div className="headerItem">

                            <FaHeart />

                            <span>Wishlist</span>

                        </div>

                        <div className="headerItem">

                            <FaPhoneAlt />

                            <span>+996 700 000 000</span>

                        </div>

                        <div className="cart">

                            <FaShoppingCart />

                            <span>Cart</span>

                        </div>

                    </div>

                </div>

            </header>

            {/* ================= NAVBAR ================= */}

            <nav className="navbarHome">

                <div className="container">

                    <div className="menu">

                        <div className="menuItem">

                            <FaBars />

                            Categories

                        </div>

                        <div className="menuItem">
                            Beauty Care
                        </div>

                        <div className="menuItem">
                            Sports Nutrition
                        </div>

                        <div className="menuItem">
                            Home Healthcare
                        </div>

                        <div className="menuItem">
                            Mother & Baby
                        </div>

                        <div className="menuItem">
                            Medicines
                        </div>

                        <div className="menuItem">
                            Brands
                        </div>

                        <a href="/home3" className="menuItem">
                            All Products
                        </a>

                        <a href="#why-choose-us" className="menuItem">
                            Why Choose Us
                        </a>

                        <div className="menuItem offers">

                            Offers

                        </div>

                    </div>

                </div>

            </nav>

            {/* ================= HERO ================= */}

            <section className="hero">

                <div className="container heroContainer">

                    <div className="heroLeft">

                        <span className="smallTitle">

                            Your Trusted Pharmacy

                        </span>

                        <h1>

                            One Stop Solution

                            <br />

                            For All Your

                            <span>

                                Medicine Needs

                            </span>

                        </h1>

                        <p>

                            Shop thousands of medicines, supplements,
                            healthcare products and beauty essentials
                            delivered to your doorstep.

                        </p>

                        <button>

                            Shop Now

                        </button>

                    </div>

                    <div className="heroRight">

                        <img
                            src="/images/hero.png"
                            alt=""
                        />

                    </div>

                </div>

            </section>

            {/* ================= CATEGORIES ================= */}

            <section className="categories">

                <div className="container">

                    <div className="sectionTitle">

                        <h2>

                            Shop By Categories

                        </h2>

                    </div>

                    <div className="categoryGrid">

                        {categories.map((item) => (

                            <div
                                className="categoryCard"
                                key={item.id}
                            >

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <h4>

                                    {item.name}

                                </h4>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* Далее будет Instant Pharmacy */}

            {/* ================= INSTANT PHARMACY ================= */}

            <section className="instantPharmacy">

                <div className="container">

                    <div className="titleRow">

                        <div>

                            <h2>Instant Pharmacy</h2>

                            <p>Delivered within 30 minutes</p>

                        </div>

                        <button className="viewBtn">

                            View All

                        </button>

                    </div>

                    <div className="productGrid">

                        {filteredProducts.slice(0, 8).map((item) => (

                            <div
                                className="productCard"
                                key={item.id}
                            >

                                <div className="productImage">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />

                                </div>

                                <span className="productCategory">

                                    {item.category}

                                </span>

                                <h4>

                                    {item.name}

                                </h4>

                                <div className="rating">

                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />

                                </div>

                                <div className="priceRow">

                                    <h3>

                                        ${item.price}

                                    </h3>

                                    <button>

                                        Add

                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* ================= PRESCRIPTION ================= */}

            <section className="prescription">

                <div className="container prescriptionBox">

                    <div className="prescriptionLeft">

                        <img
                            src="/images/prescription.png"
                            alt=""
                        />

                    </div>

                    <div className="prescriptionRight">

                        <h2>

                            Order With Prescription

                        </h2>

                        <p>

                            Upload your doctor's prescription
                            and we'll deliver your medicines
                            safely and quickly.

                        </p>

                        <button>

                            Upload Prescription

                        </button>

                    </div>

                </div>

            </section>

            {/* ================= FEATURED BRANDS ================= */}

            <section className="brandsSection">

                <div className="container">

                    <div className="titleRow">

                        <h2>

                            Featured Brands

                        </h2>

                        <button className="viewBtn">

                            View All

                        </button>

                    </div>

                    <div className="brandGrid">

                        {brands.map((brand) => (

                            <div
                                className="brandCard"
                                key={brand.id}
                            >

                                <img
                                    src={brand.image}
                                    alt={brand.name}
                                />

                                <h5>

                                    {brand.name}

                                </h5>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* ================= POPULAR CATEGORIES ================= */}

            <section className="popularCategory">

                <div className="container">

                    <div className="titleRow">

                        <h2>

                            Popular Categories

                        </h2>

                    </div>

                    <div className="categoryButtons">

                        <button
                            className={
                                activeCategory === "All"
                                    ? "active"
                                    : ""
                            }
                            onClick={() =>
                                setActiveCategory("All")
                            }
                        >

                            All

                        </button>

                        {categories.map((item) => (

                            <button
                                key={item.id}
                                className={
                                    activeCategory === item.name
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setActiveCategory(item.name)
                                }
                            >

                                {item.name}

                            </button>

                        ))}

                    </div>

                    <div className="productGrid">

                        {filteredProducts.map((item) => (

                            <div
                                className="productCard"
                                key={item.id}
                            >

                                <div className="productImage">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />

                                </div>

                                <span className="productCategory">

                                    {item.category}

                                </span>

                                <h4>

                                    {item.name}

                                </h4>

                                <div className="rating">

                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />

                                </div>

                                <div className="priceRow">

                                    <h3>

                                        ${item.price}

                                    </h3>

                                    <button>

                                        Add

                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* Далее будет Download App */}
            {/* ================= DOWNLOAD APP ================= */}

            <section className="downloadApp">

                <div className="container downloadContainer">

                    <div className="downloadLeft">

                        <span className="downloadTag">

                            Mobile App

                        </span>

                        <h2>

                            Revolutionize Your
                            <br />
                            Health Journey

                        </h2>

                        <p>

                            Download our pharmacy application and
                            order medicines anywhere, anytime.
                            Fast delivery, secure payment and
                            exclusive offers.

                        </p>

                        <div className="storeButtons">

                            <img
                                src="/images/appstore.png"
                                alt=""
                            />

                            <img
                                src="/images/googleplay.png"
                                alt=""
                            />

                        </div>

                    </div>

                    <div className="downloadRight">

                        <img
                            src="/images/app.png"
                            alt=""
                        />

                    </div>

                </div>

            </section>

            {/* ================= BEST FOR LESS ================= */}

            <section className="bestProducts">

                <div className="container">

                    <div className="titleRow">

                        <div>

                            <h2>

                                The Best For Less

                            </h2>

                            <p>

                                Popular products near you

                            </p>

                        </div>

                        <button className="viewBtn">

                            View All

                        </button>

                    </div>

                    <div className="productGrid">

                        {products.slice(0, 8).map((item) => (

                            <div
                                className="productCard"
                                key={item.id}
                            >

                                <div className="productImage">

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />

                                </div>

                                <span className="productCategory">

                                    {item.category}

                                </span>

                                <h4>

                                    {item.name}

                                </h4>

                                <div className="rating">

                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />

                                </div>

                                <div className="priceRow">

                                    <h3>

                                        ${item.price}

                                    </h3>

                                    <button>

                                        Add

                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* ================= SPORTS DEALS ================= */}

            <section className="sportsDeals">

                <div className="container">

                    <div className="titleRow">

                        <div>

                            <h2>

                                Checkout The Sports Deals

                            </h2>

                            <p>

                                Limited time offer

                            </p>

                        </div>

                        <span className="timer">

                            14:49 MINS LEFT

                        </span>

                    </div>

                    <div className="productGrid">

                        {products
                            .filter(item => item.category === "Sports")
                            .slice(0, 8)
                            .map((item) => (

                                <div
                                    className="productCard"
                                    key={item.id}
                                >

                                    <div className="productImage">

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                        />

                                    </div>

                                    <span className="productCategory">

                                        {item.category}

                                    </span>

                                    <h4>

                                        {item.name}

                                    </h4>

                                    <div className="rating">

                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />

                                    </div>

                                    <div className="priceRow">

                                        <h3>

                                            ${item.price}

                                        </h3>

                                        <button>

                                            Add

                                        </button>

                                    </div>

                                </div>

                            ))}

                    </div>

                </div>

            </section>

            {/* ================= WHY CHOOSE US ================= */}

            <section className="whyChoose" id="why-choose-us">

                <div className="container">

                    <div className="sectionTitle">

                        <h2>

                            Why Choose Us

                        </h2>

                    </div>

                    <div className="whyGrid">

                        <div className="whyCard">

                            <img

                            />

                            <h2>

                                32M+

                            </h2>

                            <p>

                                Registered Users

                            </p>

                        </div>

                        <div className="whyCard">

                            <img

                            />

                            <h2>

                                36M+

                            </h2>

                            <p>

                                Orders Delivered

                            </p>

                        </div>

                        <div className="whyCard">

                            <img

                            />

                            <h2>

                                99K+

                            </h2>

                            <p>

                                Products Available

                            </p>

                        </div>

                        <div className="whyCard">

                            <img

                            />

                            <h2>

                                19K+

                            </h2>

                            <p>

                                Delivery Locations

                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* Далее будут Blogs + Newsletter + Footer */}
            {/* ================= LATEST BLOGS ================= */}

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