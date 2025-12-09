import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

// CREATE ORDER
router.post("/create", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();

    res.json({
      success: true,
      message: "Order created successfully",
      order: newOrder,
    });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

// GET ORDERS BY USER (For Customers)
router.get("/user/:userId", async (req, res) => {
  try {
    const userOrders = await Order.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });

    res.json({ success: true, orders: userOrders });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

// GET ALL ORDERS (For Supplier)
router.get("/all", async (req, res) => {
  try {
    const allOrders = await Order.find().sort({ createdAt: -1 });

    res.json({ success: true, orders: allOrders });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

// UPDATE ORDER STATUS
router.put("/update-status/:id", async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json({ success: true, order: updated });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

export default router;
