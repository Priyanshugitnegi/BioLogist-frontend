import React from "react";
import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import "./Cart.css";

const Cart = () => {
  return (
    <section className="cart-page">
      <div className="container">
        <div className="cart-coming-soon">
          <div className="coming-soon-icon">
            <Clock size={30} />
          </div>

          <span className="coming-soon-label">
            COMING SOON
          </span>

          <h1>Online Shopping Coming Soon!</h1>

          <p>
            We're working on bringing you a convenient online shopping
            experience. Soon, you'll be able to browse products, place
            orders and track your purchases directly through our website.
          </p>

          <div className="coming-soon-actions">
            <Link to="/products" className="btn-primary">
              Explore Products
            </Link>

            <Link to="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;