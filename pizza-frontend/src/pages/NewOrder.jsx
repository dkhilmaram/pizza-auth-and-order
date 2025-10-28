// src/pages/NewOrder.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function NewOrder() {
  const navigate = useNavigate();
  // Quick presets: when user picks a preset we redirect to configurator with preset state
  const presets = [
    { name: "Margherita", toppings: ["Cheese", "Tomato"] },
    { name: "Pepperoni", toppings: ["Cheese", "Pepperoni"] },
    { name: "Veggie", toppings: ["Cheese", "Mushrooms", "Olives"] },
  ];

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={{ color: "#cc3300" }}>Start a New Order</h2>
        <p style={{ marginBottom: 18 }}>Choose a preset or customize your own pizza</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 320 }}>
          {presets.map((p) => (
            <button
              key={p.name}
              style={presetBtn}
              onClick={() => navigate("/pizza-configurator", { state: { preset: p } })}
            >
              🍽 {p.name}
            </button>
          ))}

          <button
            onClick={() => navigate("/pizza-configurator")}
            style={{ ...presetBtn, background: "#cc3300", color: "#fff" }}
          >
            🎨 Customize My Pizza
          </button>
        </div>

        <button onClick={() => navigate("/quickorder")} style={backBtn}>
          ← Back
        </button>
      </div>
    </div>
  );
}

const page = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#fff2e6",
  fontFamily: "Poppins, sans-serif",
};

const card = {
  background: "white",
  padding: 32,
  borderRadius: 12,
  boxShadow: "0 8px 28px rgba(0,0,0,0.12)",
  textAlign: "center",
};

const presetBtn = {
  padding: "12px 14px",
  borderRadius: 10,
  border: "none",
  background: "#ffd89b",
  cursor: "pointer",
  fontWeight: 700,
};

const backBtn = {
  marginTop: 18,
  background: "#333",
  color: "#fff",
  border: "none",
  padding: "8px 12px",
  borderRadius: 8,
  cursor: "pointer",
};
