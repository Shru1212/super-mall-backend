const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/checkout", (req, res) => {
  const cart = req.body.cart || [];

  if (cart.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  res.json({
    message: "Order placed successfully",
    items: cart.length,
    totalAmount
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));
