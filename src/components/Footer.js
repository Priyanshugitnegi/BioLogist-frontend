import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
} from "lucide-react";

import API from "../api/axios";
import logo from "../assets/logo.png";

import "./Footer.css";

const Footer = () => {
  const [categories, setCategories] = useState([]);

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get("/api/categories/");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.results || [];

        setCategories(data);
      } catch (error) {
        console.error("Footer category fetch failed:", error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* COMPANY INFORMATION */}
        <div className="footer-section logo-section">

          <Link to="/" className="footer-logo">

            <img
              src={logo}
              alt="BioLogist Scientific Private Limited"
              className="footer-logo-img"
            />

            <span className="footer-brand">
              BioLogist Scientific Private Limited
            </span>

          </Link>

          <p className="footer-desc">
            BioLogist Scientific Private Limited delivers
            high-quality molecular biology kits, reagents,
            and solutions designed for precision,
            reproducibility, and efficiency in modern laboratories.
          </p>

          <div className="social-links">

            <a
              href="https://www.instagram.com/biologist_scientific/"
              aria-label="BioLogist Scientific Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={20} />
              <span>Follow us on Instagram</span>
            </a>

          </div>

        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">

          <h3 className="footer-title">
            Quick Links
          </h3>

          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/products">Products</Link>
            </li>

            <li>
              <Link to="/about">About Us</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>

            <li>
              <Link to="/enquiry">Enquiry</Link>
            </li>
          </ul>

        </div>

        {/* DYNAMIC PRODUCT CATEGORIES */}
        <div className="footer-section">

          <h3 className="footer-title">
            Product Categories
          </h3>

          <ul className="footer-links">

            {categories.map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/products?category=${encodeURIComponent(cat.slug)}`}
                >
                  {cat.name}
                </Link>
              </li>
            ))}

          </ul>

        </div>

        {/* CONTACT INFORMATION */}
        <div className="footer-section">

          <h3 className="footer-title">
            Get in Touch
          </h3>

          {/* EMAIL */}
          <div className="contact-item">
            <Mail size={18} />

            <a href="mailto:biologist.scientific@yahoo.com">
              biologist.scientific@yahoo.com
            </a>
          </div>

          {/* PHONE NUMBER 1 */}
          <div className="contact-item">
            <Phone size={18} />

            <a href="tel:+919315499796">
              +91 9315499796
            </a>
          </div>

          {/* PHONE NUMBER 2 */}
          <div className="contact-item">
            <Phone size={18} />

            <a href="tel:+919971979690">
              +91 9971979690
            </a>
          </div>

          {/* COMPANY ADDRESS */}
          <div className="contact-item">
            <MapPin size={18} />

            <span>
              BioLogist Scientific Private Limited,
              201/235C, Shanti Complex,
              New Manglapuri Village, Sultanpur,
              New Delhi, Delhi 110030, India
            </span>
          </div>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} BioLogist Scientific
          Private Limited. All rights reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;