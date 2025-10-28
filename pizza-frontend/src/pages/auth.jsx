// src/pages/Auth.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";

      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : formData;

      const res = await axios.post(url, payload);
      alert(res.data.message || "Success!");

      if (!isLogin) {
        // after register -> switch to login and clear password only
        setIsLogin(true);
        setFormData((s) => ({ ...s, password: "" }));
      } else {
        // login
        if (res.data.token) {
          localStorage.setItem("token", res.data.token);
          navigate("/quickorder");
        }
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Error";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <img
          src="/assets/pizza-logo.jpg"
          alt="Pizza Logo"
          style={{ width: 60, marginBottom: 12 }}
        />
        <h2 style={{ color: "#cc3300", marginBottom: 18 }}>
          {isLogin ? "Login to Pizza Pete’s" : "Create Your Pizza Pete’s Account"}
        </h2>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <input
                name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange}
                style={inputStyle}
                autoComplete="off"
                required
              />
              <input
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                style={inputStyle}
                autoComplete="off"
                required
              />
              <input
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                style={inputStyle}
                autoComplete="off"
                required
              />
            </>
          )}

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
            autoComplete="off"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={inputStyle}
            autoComplete={isLogin ? "new-password" : "off"}
            required
          />

          <button type="submit" style={submitStyle} disabled={loading}>
            {loading ? (isLogin ? "Logging in..." : "Registering...") : isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p style={{ marginTop: 14 }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin((s) => !s)}
            style={{ color: "#cc3300", background: "none", border: "none", cursor: "pointer", fontWeight: "bold" }}
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}

// Styles
const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#ffe6cc",
  fontFamily: "Poppins, sans-serif",
};

const cardStyle = {
  background: "white",
  padding: "36px 40px",
  width: 400,
  borderRadius: 16,
  boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  textAlign: "center",
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  marginBottom: 10,
  borderRadius: 8,
  border: "1px solid #d1d5db",
  outline: "none",
  fontSize: 14,
};

const submitStyle = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#cc3300",
  color: "white",
  border: "none",
  borderRadius: 8,
  fontSize: 16,
  cursor: "pointer",
};
