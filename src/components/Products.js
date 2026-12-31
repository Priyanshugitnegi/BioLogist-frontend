import React, { useEffect, useState, useMemo } from "react";
import api from "../api/axios";
import { Link, useLocation } from "react-router-dom";
import "./Products.css";

import kitBoxImg from "../assets/kit box.jpeg";
import bufferBottleImg from "../assets/buffer bottle.jpeg";

// Display TM as a small raised trademark symbol
const formatProductName = (name) => {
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

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const categorySlug = params.get("category") || "all";
  const subId = params.get("sub");
  const searchQuery = params.get("q")?.toLowerCase() || "";

  /* =======================
     FETCH ALL PRODUCTS
  ======================= */
  useEffect(() => {
    const fetchAllProducts = async () => {
      let all = [];
      let url = "/api/products/";

      while (url) {
        const res = await api.get(url);

        all = [...all, ...(res.data.results || [])];

        url = res.data.next;
      }

      setProducts(all);
    };

    fetchAllProducts().catch((error) => {
      console.error("Failed to fetch products:", error);
    });
  }, []);

  /* =======================
     FETCH CATEGORIES
  ======================= */
  useEffect(() => {
    api
      .get("/api/categories/")
      .then((res) => {
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.results || [];

        setCategories(data);
      })
      .catch((error) => {
        console.error("Failed to fetch categories:", error);
      });
  }, []);

  /* =======================
     FILTER LOGIC
  ======================= */
  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (categorySlug !== "all") {
      const selectedCategory = categories.find(
        (c) => c.slug === categorySlug
      );

      if (selectedCategory) {
        list = list.filter(
          (p) => String(p.category) === String(selectedCategory.id)
        );
      }
    }

    if (subId) {
      list = list.filter(
        (p) => String(p.subcategory) === String(subId)
      );
    }

    if (searchQuery) {
      list = list.filter((p) => {
        const nameMatch = p.name?.toLowerCase().includes(searchQuery);

        const variantMatch = p.variants?.some((v) =>
          v.catalog_number?.toLowerCase().includes(searchQuery)
        );

        return nameMatch || variantMatch;
      });
    }

    return list;
  }, [products, categories, categorySlug, subId, searchQuery]);

  /* =======================
     IMAGE LOGIC
  ======================= */
  const getProductImage = (product) => {
    const isKit = product.variants?.some((v) =>
      v.quantity?.toLowerCase().includes("kit")
    );

    return isKit ? kitBoxImg : bufferBottleImg;
  };

  /* =======================
     VARIANT DISPLAY
  ======================= */
  const getVariantDisplay = (product) => {
    const variants = product.variants || [];

    if (variants.length === 1) {
      const packSize = variants[0].quantity;

      return packSize
        ? `Pack Size: ${packSize}`
        : "Pack size unavailable";
    }

    if (variants.length > 1) {
      return `${variants.length} variants`;
    }

    return "No variants available";
  };

  return (
    <div className="products-page">

      {/* PAGE HEADER */}
      <header className="products-header">
        <h1>Our Products</h1>

        <p>
          Premium molecular biology reagents trusted worldwide
        </p>
      </header>

      {/* CATEGORY FILTERS */}
      <div className="category-bar">

        <Link
          to="/products"
          className={`category-pill ${
            categorySlug === "all" ? "active" : ""
          }`}
        >
          All Products
          <span>{products.length}</span>
        </Link>

        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/products?category=${encodeURIComponent(cat.slug)}`}
            className={`category-pill ${
              cat.slug === categorySlug ? "active" : ""
            }`}
          >
            {formatProductName(cat.name)}

            <span>
              {cat.product_count ?? 0}
            </span>
          </Link>
        ))}

      </div>

      {/* PRODUCT GRID */}
      <section className="products-grid">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.slug}`}
              className="product-card"
            >

              <img
                src={getProductImage(product)}
                alt={product.name}
              />

              <h3>
                {formatProductName(product.name)}
              </h3>

              <p>
                {getVariantDisplay(product)}
              </p>

            </Link>
          ))
        ) : (
          <p className="no-products">
            No products found.
          </p>
        )}

      </section>

    </div>
  );
};

export default Products;