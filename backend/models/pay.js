import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    method: {
      type: String, // "upi" or "card"
      required: true,
    },

    upiId: {
      type: String,
      default: null,
    },

    cardNumber: {
      type: String,
      default: null,
    },

    status: {
      type: String,
      default: "pending", // pending | success | failed
    },
  },
  { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
