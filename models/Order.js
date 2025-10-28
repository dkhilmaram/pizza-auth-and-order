const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  pizzas: [
    {
      name: String,
      size: String,
      crust: String,
      toppings: [String],
      quantity: Number,
    },
  ],
  totalPrice: Number,
  status: { type: String, default: "preparing" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Order", orderSchema);


