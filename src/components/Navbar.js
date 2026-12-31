import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

import api from "../api/axios";
import { useAuth } from "../contexts/AuthContext";

import logo from "../assets/logo.png";
import "./Navbar.css";
import SearchDropdown from "./SearchDropdown";

// Display TM as a small raised trademark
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

const Navbar = () => {
  const [categories, setCategories] = useState([]);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const timeoutRef = useRef(null);
  const navigate = useNavigate();

  const { isAuthenticated, logout } = useAuth();

  useEffect(() => {
    api
      .get("/api/categories/")
      .then((res) => {
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.results || [];

        setCategories(data);
        setActiveCategory(data[0] || null);
      })
      .catch((err) => console.error("Category fetch failed", err));
  }, []);

  const openMenu = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setShowMegaMenu(true);
  };

  const closeMenu = () => {
    timeoutRef.current = setTimeout(() => {
      setShowMegaMenu(false);
    }, 200);
  };

  const goToCategory = (slug) => {
    setShowMegaMenu(false);
    navigate(`/products?category=${slug}`);
  };

  const goToSubcategory = (catSlug, subId) => {
    setShowMegaMenu(false);
    navigate(`/products?category=${catSlug}&sub=${subId}`);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* LOGO AND COMPANY NAME */}
        <Link to="/" className="logo">
          <img
            src={logo}
            alt="BioLogist Scientific Private Limited"
          />

          <span className="brand-text">
            BioLogist Scientific Private Limited
          </span>
        </Link>

        {/* SEARCH */}
        <div className="nav-search-wrapper">
          <SearchDropdown />
        </div>

        {/* NAV LINKS */}
        <ul className="nav-links">

          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About Us</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>

          {/* PRODUCTS MEGA MENU */}
          <li
            className="mega-dropdown"
            onMouseEnter={openMenu}
            onMouseLeave={closeMenu}
          >
            <Link to="/products" className="nav-link">
              Products
            </Link>

            {showMegaMenu && (
              <div className="mega-menu">

                <div className="mega-left">

                  <div
                    className="mega-cat"
                    onClick={() => goToCategory("all")}
                  >
                    All Products
                  </div>

                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className={`mega-cat ${
                        activeCategory?.id === cat.id ? "active" : ""
                      }`}
                      onMouseEnter={() => setActiveCategory(cat)}
                      onClick={() => goToCategory(cat.slug)}
                    >
                      <span>
                        {formatTrademark(cat.name)}
                      </span>

                      <span className="cat-count">
                        ({cat.product_count || 0})
                      </span>
                    </div>
                  ))}

                </div>

                <div className="mega-right">

                  {activeCategory?.subcategories?.length ? (
                    activeCategory.subcategories.map((sub) => (
                      <div
                        key={sub.id}
                        className="mega-sub"
                        onClick={() =>
                          goToSubcategory(activeCategory.slug, sub.id)
                        }
                      >
                        {formatTrademark(sub.name)}
                      </div>
                    ))
                  ) : (
                    <div className="mega-empty">
                      No subcategories available
                    </div>
                  )}

                </div>

              </div>
            )}
          </li>

          <li>
            <Link to="/enquiry">Enquiry</Link>
          </li>

          {/* AUTHENTICATION */}
          {isAuthenticated ? (
            <li
              className="nav-link"
              style={{ cursor: "pointer" }}
              onClick={handleLogout}
            >
              Logout
            </li>
          ) : (
            <li>
              <Link to="/login">Login</Link>
            </li>
          )}

          {/* CART - COMING SOON */}
          <li className="cart-item">
            <Link
              to="/cart"
              className="cart-coming-soon-link"
              title="Online shopping coming soon"
              aria-label="Shopping cart - Coming soon"
            >
              <ShoppingCart size={23} />

              <span className="cart-coming-soon-tooltip">
                Coming Soon
              </span>
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;