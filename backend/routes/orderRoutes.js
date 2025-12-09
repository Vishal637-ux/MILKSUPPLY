import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

/* ------------------------------------------
   1️⃣ Create Single Product Order (Buy Now)
------------------------------------------- */
router.post("/create", async (req, res) => {
  try {
    const newOrder = new Order({
      userId: req.body.userId,
      items: [
        {
          productId: req.body.productId,
          title: req.body.title,
          price: req.body.price,
          image: req.body.image,
          quantity: 1,
        },
      ],
      totalAmount: req.body.price,
      paymentMethod: req.body.paymentMethod || "COD",
      status: "pending",
    });

    await newOrder.save();

    res.json({
      success: true,
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

/* ------------------------------------------
   2️⃣ Create Multiple Product Order (Cart)
------------------------------------------- */
router.post("/create-multiple", async (req, res) => {
  try {
    const { userId, items, paymentMethod, totalAmount } = req.body;

    if (!items || items.length === 0) {
      return res.json({ success: false, message: "Cart empty" });
    }

    // Normalize cart items (safety)
    const formattedItems = items.map((item) => ({
      productId: item.id,
      title: item.title,
      price: item.price,
      image: item.image,
      quantity: item.quantity || 1,
    }));

    const newOrder = new Order({
      userId,
      items: formattedItems,
      totalAmount,
      paymentMethod: paymentMethod || "UPI",
      status: "pending",
    });

    await newOrder.save();

    res.json({
      success: true,
      message: "Order placed successfully from cart",
      order: newOrder,
    });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

/* ------------------------------------------
   3️⃣ Get all orders by user
------------------------------------------- */
router.get("/user/:id", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.id }).sort({
      createdAt: -1,
    });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

export default router;
