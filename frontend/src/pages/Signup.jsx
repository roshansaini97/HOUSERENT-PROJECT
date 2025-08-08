import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import "../styles/Signup.css"; // component stylesheet

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", userType: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setError("");
  };

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password.trim() || !form.userType) {
      setError("कृपया सभी फ़ील्ड भरें।");
      return;
    }
    if (!validateEmail(form.email)) {
      setError("कृपया सही ईमेल दर्ज करें।");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/api/auth/signup", {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        userType: form.userType
      });

      setLoading(false);
      alert(res.data?.message || "Signup successful");
      navigate("/signin", { replace: true });
    } catch (err) {
      setLoading(false);
      const msg = err?.response?.data?.message || err?.response?.data?.error || "Signup failed. कृपया फिर से कोशिश करें।";
      setError(msg);
    }
  };

  return (
    <div className="page-wrap">
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="logo">HOUSERENT</div>
        <h2 className="title">Create an account</h2>

        {error && <div className="error">{error}</div>}

        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />

        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={form.password} onChange={handleChange} placeholder="Enter password" />

        <label htmlFor="userType">User type</label>
        <select id="userType" name="userType" value={form.userType} onChange={handleChange}>
          <option value="">-- Select one --</option>
          <option value="student">Student</option>
          <option value="agent">Agent</option>
          <option value="owner">Owner</option>
        </select>

        <button type="submit" className="btn" disabled={loading}>{loading ? "Signing up..." : "Sign Up"}</button>

        <p className="small">Already have an account? <Link to="/signin">Sign in</Link></p>
      </form>
    </div>
  );
};

export default Signup;
