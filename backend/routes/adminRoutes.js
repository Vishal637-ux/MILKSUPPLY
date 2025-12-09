import express from "express";
import { verifyAdmin } from "../middleware/verifyAdmin.js";
import User from "../models/User.js";
import Supplier from "../models/Supplier.js";   // FIXED
import Order from "../models/Order.js";
import Product from "../models/Product.js";     // FIXED
import Stock from "../models/Stock.js";

const router = express.Router();

// protect all admin routes
router.use(verifyAdmin);

// GET overview stats
router.get("/stats", async (req, res) => {
  try {
    const customersCount = await User.countDocuments({ role: "customer" });
    const suppliersCount = await User.countDocuments({ role: "supplier" });
    const ordersCount = await Order.countDocuments();

    const revenueData = await Order.aggregate([
      { $group: { _id: null, total: { $sum: "$price" } } },
    ]);

    res.json({
      success: true,
      customersCount,
      suppliersCount,
      ordersCount,
      revenue: revenueData[0]?.total || 0,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
});

// CUSTOMERS
router.get("/customers", async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" }).sort({ createdAt: -1 });
    res.json({ success: true, customers });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// SUPPLIERS
router.get("/suppliers", async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ createdAt: -1 });
    res.json({ success: true, suppliers });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ORDERS
router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PRODUCTS
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// STOCK TODAY
router.get("/stock/today", async (req, res) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const stocks = await Stock.find({
      date: { $gte: todayStart, $lte: todayEnd },
    });

    const total = stocks.reduce((sum, item) => sum + (item.liters || 0), 0);

    res.json({ success: true, total, stocks });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
