import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, updateQty } = useCart();
  const navigate = useNavigate();

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="px-6 py-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

        {/* If cart empty */}
        {cart.length === 0 && (
          <p className="text-gray-600 text-lg">
            Your cart is empty. Add products to continue.
          </p>
        )}

        {/* Cart Items */}
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white p-4 rounded-xl shadow"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 rounded-lg"
                />
                <div>
                  <h2 className="text-xl font-semibold">{item.title}</h2>
                  <p className="text-gray-600">₹{item.price}</p>

                  {/* Quantity Buttons */}
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      className="px-3 py-1 bg-gray-300 rounded"
                      onClick={() =>
                        updateQty(item.id, item.qty > 1 ? item.qty - 1 : 1)
                      }
                    >
                      -
                    </button>

                    <span className="font-semibold">{item.qty}</span>

                    <button
                      className="px-3 py-1 bg-gray-300 rounded"
                      onClick={() => updateQty(item.id, item.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-600 font-semibold"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="bg-white p-6 mt-8 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-4">Cart Summary</h2>

            <p className="text-lg">
              Total Amount:{" "}
              <span className="font-bold">₹{totalAmount}</span>
            </p>

            <button
              onClick={() => navigate("/payment")}
              className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
            >
              Proceed to Payment
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
