import express from "express";
import Subscription from "../models/Subscription.js";

const router = express.Router();

// CREATE SUBSCRIPTION
router.post("/create", async (req, res) => {
  try {
    const sub = new Subscription(req.body);
    await sub.save();

    res.json({ success: true, message: "Subscription activated", sub });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
});

// GET USER SUBSCRIPTIONS
router.get("/user/:id", async (req, res) => {
  try {
    const sub = await Subscription.findOne({ userId: req.params.id });

    if (!sub) {
      return res.json({ success: true, subscription: null });
    }

    res.json({ success: true, subscription: sub });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
