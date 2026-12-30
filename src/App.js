
import React from "react";
import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Products from "./components/Products";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import Enquiry from "./components/Enquiry";
import OrderSuccess from "./components/OrderSuccess";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Signup from "./components/Signup";

import { useAuth } from "./contexts/AuthContext";

import "./App.css";

// Protect pages that require authentication
const RequireAuth = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Redirect logged-in users away from login/signup
const GuestOnly = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <div className="App">
      {!isAuthPage && isAuthenticated && <Navbar />}

      <main>
        <Routes>
          {/* Public authentication pages */}
          <Route
            path="/login"
            element={
              <GuestOnly>
                <Login />
              </GuestOnly>
            }
          />

          <Route
            path="/signup"
            element={
              <GuestOnly>
                <Signup />
              </GuestOnly>
            }
          />

          {/* Protected website pages */}
          <Route
            path="/"
            element={<RequireAuth><Home /></RequireAuth>}
          />

          <Route
            path="/products"
            element={<RequireAuth><Products /></RequireAuth>}
          />

          <Route
            path="/product/:slug"
            element={<RequireAuth><ProductDetail /></RequireAuth>}
          />

          <Route
            path="/about"
            element={<RequireAuth><About /></RequireAuth>}
          />

          <Route
            path="/contact"
            element={<RequireAuth><Contact /></RequireAuth>}
          />

          <Route
            path="/cart"
            element={<RequireAuth><Cart /></RequireAuth>}
          />

          <Route
            path="/enquiry"
            element={<RequireAuth><Enquiry /></RequireAuth>}
          />

          <Route
            path="/order-success"
            element={<RequireAuth><OrderSuccess /></RequireAuth>}
          />

          <Route
            path="*"
            element={
              <RequireAuth>
                <div style={{ padding: "4rem", textAlign: "center" }}>
                  <h1>404</h1>
                  <p>Page Not Found</p>
                  <a href="/">Go Home</a>
                </div>
              </RequireAuth>
            }
          />
        </Routes>
      </main>

      {!isAuthPage && isAuthenticated && <Footer />}
    </div>
  );
}

export default App;
