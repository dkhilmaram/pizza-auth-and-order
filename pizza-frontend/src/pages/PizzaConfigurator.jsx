// src/pages/PizzaConfigurator.jsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function PizzaConfigurator() {
  const navigate = useNavigate();
  const location = useLocation();
  const preset = location.state?.preset || null;

  const [size, setSize] = useState(preset ? "Medium" : "Medium");
  const [crust, setCrust] = useState("Normal");
  const [toppings, setToppings] = useState(preset ? preset.toppings : []);
  const [loading, setLoading] = useState(false);

  const allToppings = ["Cheese", "Pepperoni", "Mushrooms", "Onions", "Olives", "Ham", "Tomato"];

  const toggleTopping = (t) => {
    setToppings((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("You must be logged in to place an order.");

      const body = { size, crust, toppings };
      const res = await axios.post("http://localhost:5000/api/orders", body, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert(res.data.message || "Order placed!");
      navigate("/quickorder");
    } catch (err) {
      alert(err.response?.data?.message || err.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={cfgBg}>
      <div style={cfgCard}>
        <img src="/assets/pizza-logo.jpg" alt="logo" style={{ width: 56, marginBottom: 8 }} />
        <h2 style={{ color: "#cc3300" }}>{preset ? `${preset.name} (customize)` : "Customize your pizza"}</h2>

        <form onSubmit={handleSubmit} style={{ width: 360 }}>
          <label style={label}>Size</label>
          <select value={size} onChange={(e) => setSize(e.target.value)} style={select}>
            <option>Small</option>
            <option>Medium</option>
            <option>Large</option>
          </select>

          <label style={label}>Crust</label>
          <select value={crust} onChange={(e) => setCrust(e.target.value)} style={select}>
            <option>Normal</option>
            <option>Thin</option>
            <option>Cheese Stuffed</option>
          </select>

          <label style={label}>Toppings</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
            {allToppings.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => toggleTopping(t)}
                style={{
                  padding: "8px 10px",
                  borderRadius: 8,
                  border: toppings.includes(t) ? "2px solid #cc3300" : "1px solid #ccc",
                  background: toppings.includes(t) ? "#fff8f6" : "#fff",
                  cursor: "pointer",
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" disabled={loading} style={primaryBtn}>
              {loading ? "Placing..." : "Place Order"}
            </button>
            <button type="button" onClick={() => navigate("/quickorder")} style={secondaryBtn}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* styles */
const cfgBg = {
  minHeight: "100vh",
  backgroundImage: "url('/assets/pizza-background.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "Poppins, sans-serif",
};

const cfgCard = {
  background: "rgba(255,255,255,0.95)",
  padding: 28,
  borderRadius: 14,
  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  width: 420,
  textAlign: "center",
};

const label = { display: "block", marginBottom: 6, fontWeight: 700, color: "#333" };
const select = { width: "100%", padding: "10px", borderRadius: 8, marginBottom: 12, border: "1px solid #ddd" };
const primaryBtn = { background: "#cc3300", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8, cursor: "pointer", fontWeight: 700 };
const secondaryBtn = { background: "#eee", color: "#333", border: "none", padding: "10px 14px", borderRadius: 8, cursor: "pointer" };

