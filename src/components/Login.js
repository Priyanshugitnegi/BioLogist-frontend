
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import api from "../api/axios";
import { useAuth } from "../contexts/AuthContext";

import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [stayLoggedIn, setStayLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/api/auth/login/", {
        username,
        password,
      });

      login(res.data.access, res.data.refresh, stayLoggedIn);
      navigate("/");
    } catch (err) {
      setError(
        err?.response?.data?.detail ||
        "Invalid username or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="login-page"
      style={{
        backgroundImage: `
          linear-gradient(
            135deg,
            rgba(25, 11, 39, 0.68),
            rgba(50, 16, 68, 0.48),
            rgba(13, 148, 136, 0.16)
          ),
          url("${process.env.PUBLIC_URL}/images/biologist-login-bg.jpg")
        `,
      }}
    >
      <div className="login-brand">
        <div className="login-brand-logo">
          <img
            src={`${process.env.PUBLIC_URL}/favicon.png`}
            alt="BioLogist Scientific Private Limited Logo"
          />
        </div>

        <h1>BioLogist Scientific Private Limited</h1>
        <p>Life Sciences • Research • Lab Solutions</p>
      </div>

      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-heading">
          <span className="login-eyebrow">WELCOME BACK</span>
          <h2>Customer Login</h2>
          <p>Sign in to continue to your BioLogist account.</p>
        </div>

        {error && <div className="login-error">{error}</div>}

        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
        </div>

        <div className="login-field">
          <label htmlFor="password">Password</label>

          <div className="password-wrapper">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="login-remember">
          <label>
            <input
              type="checkbox"
              checked={stayLoggedIn}
              onChange={(e) => setStayLoggedIn(e.target.checked)}
            />
            <span>Stay logged in</span>
          </label>
        </div>

        <button
          type="submit"
          className="login-submit"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In →"}
        </button>

        <div className="login-divider">
          <span>NEW TO BIOLOGIST?</span>
        </div>

        <p className="login-footer">
          Don't have an account?{" "}
          <Link to="/signup">Create an account</Link>
        </p>

        <div className="login-security">
          <span>♢</span>
          Secure access to your research supplies
        </div>
      </form>

      <div className="login-bottom">
        © 2026 BioLogist Scientific Private Limited. All rights reserved.
      </div>
    </div>
  );
};

export default Login;
