import Payment from "../models/pay.js";


// Create payment request
export const createPayment = async (req, res) => {
  try {
    const { userId, amount, method, upiId, cardNumber } = req.body;

    const payment = await Payment.create({
      userId,
      amount,
      method,
      upiId: method === "upi" ? upiId : null,
      cardNumber: method === "card" ? cardNumber : null,
      status: "pending",
    });

    res.json({
      success: true,
      message: "Payment Initiated",
      payment,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Verify Payment
export const verifyPayment = async (req, res) => {
  try {
    const { paymentId, status } = req.body;

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment not found" });
    }

    payment.status = status; // "success" or "failed"
    await payment.save();

    res.json({
      success: true,
      message: "Payment status updated",
      payment,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get Payment History
export const getPaymentHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    const payments = await Payment.find({ userId }).sort({ createdAt: -1 });

    res.json({
      success: true,
      payments,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
