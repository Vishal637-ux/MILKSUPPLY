import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const [method, setMethod] = useState("upi");
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // ✅ Safe total calculation
  const totalAmount = cart?.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  // ✅ Payment + Save Order
  const handlePayment = async () => {
    if (!user) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    if (!cart || cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      const orderData = {
        userId: user._id,
        items: cart,
        totalAmount,
        paymentMethod: method,
        status: "paid",
      };

      console.log("Order Data:", orderData);

      // Use correct backend route for MULTIPLE orders
      const res = await fetch(
        "https://milksupply-backend.onrender.com/api/orders/create-multiple",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        }
      );

      const data = await res.json();

      if (data.success) {
        alert("Payment Successful & Order Placed!");
        clearCart();
        navigate("/customer/orders");
      } else {
        alert("Payment failed. Try again!");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error. Try again!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="px-6 py-6">
        <h1 className="text-3xl font-bold">Payment</h1>
        <p className="text-gray-600 mt-2">Complete your payment securely.</p>
      </div>

      {/* Payment Card */}
      <div className="px-6 pb-12 max-w-3xl mx-auto">
        <div className="bg-white p-6 shadow rounded-xl">
          {/* Payment Method */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => setMethod("upi")}
              className={`py-3 rounded-lg font-semibold ${
                method === "upi"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              UPI
            </button>

            <button
              onClick={() => setMethod("card")}
              className={`py-3 rounded-lg font-semibold ${
                method === "card"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              Card
            </button>
          </div>

          {/* UPI Section */}
          {method === "upi" && (
            <div className="space-y-4">
              <label className="block text-gray-700 font-semibold">
                Enter UPI ID
              </label>
              <input
                type="text"
                placeholder="example@upi"
                className="w-full border px-4 py-2 rounded-lg focus:ring focus:ring-blue-300"
              />
              <p className="text-gray-500 text-sm">
                Supported: Google Pay, PhonePe, Paytm, BHIM
              </p>
            </div>
          )}

          {/* Card Section */}
          {method === "card" && (
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold">
                  Card Number
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9101 1121"
                  className="w-full border px-4 py-2 rounded-lg focus:ring focus:ring-blue-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold">
                    Expiry
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full border px-4 py-2 rounded-lg focus:ring focus:ring-blue-300"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold">
                    CVV
                  </label>
                  <input
                    type="password"
                    placeholder="123"
                    className="w-full border px-4 py-2 rounded-lg focus:ring focus:ring-blue-300"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Summary */}
          <div className="mt-6 border-t pt-4">
            <h3 className="text-xl font-semibold mb-2">Payment Summary</h3>

            <p className="text-gray-700">
              <span className="font-semibold">Amount:</span> ₹{totalAmount}
            </p>
            <p className="text-gray-700 mt-1">
              <span className="font-semibold">Items:</span> {cart?.length}
            </p>
          </div>

          {/* Pay Now */}
          <button
            onClick={handlePayment}
            className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
          >
            Pay Now
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Payment;
