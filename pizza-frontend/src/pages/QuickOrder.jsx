// src/pages/QuickOrder.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function QuickOrder() {
  const navigate = useNavigate();

  return (
    <div style={bgWrap}>
      <div style={overlayCard}>
        <img
          src="/assets/pizza-logo.jpg"
          alt="Pizza Logo"
          style={{ width: 70, marginBottom: 12 }}
        />
        <h1 style={{ color: "#ffcc00", marginBottom: 8 }}>🍕 Pizza Pete’s</h1>
        <p style={{ color: "#fff", marginBottom: 28 }}>Quick Order — pick one option below</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, width: 260 }}>
          <button style={btn("#ff3b30")} onClick={() => navigate("/neworder")}>🍕 New Order</button>
          <button style={btn("#ff9f1c")} onClick={() => alert("⭐ Favorite feature coming soon!")}>⭐ Favorite Pizza</button>
          <button style={btn("#ffd60a", "#111")} onClick={() => {
            const choices = ["Margherita", "Pepperoni", "Four Cheese", "Veggie"];
            alert(`🎁 Surprise: ${choices[Math.floor(Math.random()*choices.length)]}`);
          }}>🎁 Surprise Me</button>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/");
          }}
          style={{ marginTop: 26, background: "#333", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8, cursor: "pointer" }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}

const bgWrap = {
  minHeight: "100vh",
  backgroundImage: "url('/assets/pizza-background.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "Poppins, sans-serif",
};

const overlayCard = {
  background: "rgba(0,0,0,0.55)",
  padding: 40,
  borderRadius: 16,
  textAlign: "center",
  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
};

const btn = (bg, color = "#fff") => ({
  background: bg,
  color,
  padding: "12px 14px",
  borderRadius: 12,
  border: "none",
  fontSize: 16,
  fontWeight: "700",
  cursor: "pointer",
  boxShadow: "0 6px 14px rgba(0,0,0,0.25)"
});
