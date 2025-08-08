// src/pages/Signin.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import "../styles/Signin.css";

const Signin = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      setError("कृपया सभी फ़ील्ड भरें।");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/api/auth/signin", {
        email: form.email.trim(),
        password: form.password
      });

      setLoading(false);

      // store username in localStorage for dashboard navbar
      localStorage.setItem("username", res.data.name || "User");

      // ✅ Redirect to dashboard
      navigate("/dashboard", { replace: true });

    } catch (err) {
      setLoading(false);
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "Signin failed. कृपया फिर से कोशिश करें।";
      setError(msg);
    }
  };

  return (
    <div className="page-wrap">
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="logo">HOUSERENT</div>
        <h2 className="title">Sign in to your account</h2>

        {error && <div className="error">{error}</div>}

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter password"
        />

        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <p className="small">
          <Link to="/forgot-password">Forgot password?</Link>
        </p>

        <p className="small">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
};

export default Signin;
