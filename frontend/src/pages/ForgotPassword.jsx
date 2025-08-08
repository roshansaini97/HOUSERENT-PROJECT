import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import "../styles/ForgotPassword.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/api/auth/forgot-password", { email: email.trim() });
      setSuccess(res.data.message || "Password reset link sent to your email.");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to send reset link. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrap">
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="logo">HOUSERENT</div>
        <h2 className="title">Forgot Password</h2>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />

        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        <p className="small">
          <Link to="/signin">Back to Sign In</Link>
        </p>
      </form>
    </div>
  );
}
