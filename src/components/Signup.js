
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import api from "../api/axios";
import { useAuth } from "../contexts/AuthContext";

import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    username: "",
    full_name: "",
    email: "",
    phone_number: "",
    institution_name: "",
    password: "",
    confirm_password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm_password) {
      setError("Passwords do not match.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone_number)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);

    try {
      const registrationData = {
        username: form.username,
        full_name: form.full_name,
        email: form.email,
        phone_number: form.phone_number,
        institution_name: form.institution_name,
        password: form.password,
      };

      await api.post("/api/auth/register/", registrationData);

      const res = await api.post("/api/auth/login/", {
        username: form.username,
        password: form.password,
      });

      login(res.data.access, res.data.refresh);
      navigate("/");
    } catch (err) {
      const data = err?.response?.data;

      if (data && typeof data === "object") {
        const firstError = Object.values(data).flat()[0];
        setError(
          typeof firstError === "string"
            ? firstError
            : "Registration failed. Please check your details."
        );
      } else {
        setError("Unable to create account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="signup-page"
      style={{
        backgroundImage: `
          linear-gradient(
            135deg,
            rgba(25, 11, 39, 0.70),
            rgba(50, 16, 68, 0.48),
            rgba(13, 148, 136, 0.18)
          ),
          url("${process.env.PUBLIC_URL}/images/biologist-login-bg.jpg")
        `,
      }}
    >
      <div className="signup-brand">
        <img
          src={`${process.env.PUBLIC_URL}/favicon.png`}
          alt="BioLogist Scientific Private Limited logo"
          className="signup-logo"
        />

        <h1>BioLogist Scientific Private Limited</h1>
        <p>Life Sciences • Research • Lab Solutions</p>
      </div>

      <form className="signup-card" onSubmit={handleSubmit}>
        <div className="signup-heading">
          <span className="signup-eyebrow">JOIN OUR COMMUNITY</span>
          <h2>Create Account</h2>
          <p>Register to access BioLogist research supplies.</p>
        </div>

        {error && <div className="signup-error">{error}</div>}

        <div className="signup-field">
          <label>Full Name</label>
          <input
            type="text"
            name="full_name"
            placeholder="Enter your full name"
            value={form.full_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="signup-field">
          <label>Username</label>
          <input
            type="text"
            name="username"
            placeholder="Choose a username"
            value={form.username}
            onChange={handleChange}
            autoComplete="username"
            required
          />
        </div>

        <div className="signup-field">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>

        <div className="signup-field">
          <label>Mobile Number</label>
          <input
            type="tel"
            name="phone_number"
            placeholder="10-digit mobile number"
            value={form.phone_number}
            onChange={handleChange}
            maxLength={10}
            inputMode="numeric"
            required
          />
        </div>

        <div className="signup-field">
          <label>Institution / University Name</label>
          <input
            type="text"
            name="institution_name"
            placeholder="Enter your institution name"
            value={form.institution_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="signup-field">
          <label>Password</label>
          <div className="signup-password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              minLength={8}
              required
            />

            <button
              type="button"
              className="signup-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="signup-field">
          <label>Confirm Password</label>
          <div className="signup-password-wrapper">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirm_password"
              placeholder="Confirm your password"
              value={form.confirm_password}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />

            <button
              type="button"
              className="signup-password-toggle"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="signup-submit"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Create My Account →"}
        </button>

        <div className="signup-divider">
          <span>ALREADY REGISTERED?</span>
        </div>

        <p className="signup-footer">
          Already have an account?{" "}
          <Link to="/login">Sign in</Link>
        </p>

        <div className="signup-security">
          ♢ Your information is used to manage your BioLogist account.
        </div>
      </form>

      <div className="signup-bottom">
        © 2026 BioLogist Scientific Private Limited. All rights reserved.
      </div>
    </div>
  );
};

export default Signup;
