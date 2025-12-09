import express from "express";
import Stock from "../models/Stock.js";

const router = express.Router();

// GET ALL STOCK
router.get("/all", async (req, res) => {
  try {
    const stock = await Stock.find().sort({ date: -1 });
    res.json({ success: true, stock });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
});

export default router;
