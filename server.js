const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// Routes
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/orders"); // ✅ this must exist now

app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

mongoose.connect("mongodb://localhost:27017/pizzapetes")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));
