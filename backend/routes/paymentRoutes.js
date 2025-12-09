import express from "express";
import {
  createPayment,
  verifyPayment,
  getPaymentHistory,
} from "../controllers/paymentController.js";

const router = express.Router();

router.post("/create", createPayment);       // Create Payment
router.post("/verify", verifyPayment);       // Verify Payment
router.get("/history/:userId", getPaymentHistory); // Payment history

export default router;
