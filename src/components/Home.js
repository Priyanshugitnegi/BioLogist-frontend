import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import API from "../api/axios";
import bufferBottle from "../assets/buffer bottle.jpeg";
import kitBox from "../assets/kit box.jpeg";

import "./Home.css";

// Format TM as a small raised trademark
const formatTrademark = (name) => {
  if (!name) return name;

  return name.split(/TM\b/g).map((part, index, arr) => (
    <React.Fragment key={index}>
      {part}
      {index < arr.length - 1 && (
        <sup className="trademark-symbol">TM</sup>
      )}
    </React.Fragment>
  ));
};

const Home = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch categories dynamically
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get("/api/categories/");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.results || [];

        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch homepage categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Select category image
  const getCategoryImage = (categoryName) => {
    if (categoryName?.toLowerCase().includes("kit")) {
      return kitBox;
    }

    return bufferBottle;
  };

  // Navigate to selected category
  const handleCategoryClick = (slug) => {
    navigate(`/products?category=${encodeURIComponent(slug)}`);
  };

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="home-container">

          <h1 className="home-title">
            BioLogist Scientific Private Limited
            <br />
            <span>Precision Biotech Solutions</span>
          </h1>

          <p className="home-subtitle">
            High-quality molecular biology kits, reagents, and buffers
            engineered for accuracy, reproducibility, and efficiency.
          </p>

          <div className="home-actions">
            <Link to="/products" className="btn-primary">
              Browse Products
            </Link>

            <Link to="/contact" className="btn-outline">
              Talk to an Expert
            </Link>
          </div>

        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="category-section">

        <h2 className="section-title">
          Product Categories
        </h2>

        {loading ? (
          <p className="category-loading">
            Loading categories...
          </p>
        ) : categories.length === 0 ? (
          <p className="category-loading">
            No categories available at the moment.
          </p>
        ) : (
          <div className="category-grid">

            {categories.map((cat) => (
              <div
                key={cat.id}
                className="category-card"
                onClick={() => handleCategoryClick(cat.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    handleCategoryClick(cat.slug);
                  }
                }}
              >

                <img
                  src={getCategoryImage(cat.name)}
                  alt={cat.name}
                  loading="lazy"
                />

                <div className="category-overlay">

                  <span>
                    {formatTrademark(cat.name)}
                  </span>

                  <small>
                    {cat.product_count ?? 0} Products
                  </small>

                </div>

              </div>
            ))}

          </div>
        )}

      </section>

      {/* WHY CHOOSE BIOLOGIST */}
      <section className="home-trust">
        <div className="home-container trust-grid">

          <div className="trust-card">
            <h3>High Purity</h3>
            <p>
              Optimized formulations ensuring maximum yield and integrity.
            </p>
          </div>

          <div className="trust-card">
            <h3>Validated Protocols</h3>
            <p>
              Tested across multiple sample types and workflows.
            </p>
          </div>

          <div className="trust-card">
            <h3>Scalable Workflows</h3>
            <p>
              From single samples to high-throughput applications.
            </p>
          </div>

          <div className="trust-card">
            <h3>Expert Support</h3>
            <p>
              Real scientists. Real support. When you need it.
            </p>
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta">
        <div className="home-container cta-box">

          <h2>Ready to streamline your workflow?</h2>

          <p>
            Explore our range of molecular biology products and solutions.
          </p>

          <Link to="/products" className="btn-primary">
            Browse All Products
          </Link>

        </div>
      </section>

    </div>
  );
};

export default Home;