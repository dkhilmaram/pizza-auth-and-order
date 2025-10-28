// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Auth from "./pages/auth";
import QuickOrder from "./pages/QuickOrder";
import NewOrder from "./pages/NewOrder";
import PizzaConfigurator from "./pages/PizzaConfigurator";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/quickorder" element={<QuickOrder />} />
        <Route path="/neworder" element={<NewOrder />} />
        <Route path="/pizza-configurator" element={<PizzaConfigurator />} />
      </Routes>
    </Router>
  );
}

export default App;







