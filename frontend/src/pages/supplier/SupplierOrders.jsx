import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const SupplierOrders = () => {
  const [orders, setOrders] = useState([]);

  // FETCH ALL ORDERS
  const fetchOrders = () => {
    fetch("https://milksupply-backend.onrender.com/api/orders/all")
      .then((res) => res.json())
      .then((data) => setOrders(data.orders || []));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // MARK ORDER AS DELIVERED
  const markDelivered = async (orderId) => {
    const confirmAction = confirm("Mark this order as delivered?");
    if (!confirmAction) return;

    const res = await fetch(
      `https://milksupply-backend.onrender.com/api/orders/update-status/${orderId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "delivered" }),
      }
    );

    const data = await res.json();
    if (data.success) {
      alert("Order marked as delivered!");
      fetchOrders();
    } else {
      alert("Error updating status");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="px-6 py-8">
        <h1 className="text-3xl font-bold mb-6">Customer Orders</h1>

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              {/* Order Header */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">
                  Order #{order._id.slice(-6)}
                </h2>

                <span
                  className={`px-3 py-1 rounded-lg text-sm ${
                    order.status === "delivered"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.status.toUpperCase()}
                </span>
              </div>

              {/* Customer ID */}
              <p className="text-gray-700">
                <span className="font-semibold">Customer:</span> {order.userId}
              </p>

              {/* Order Date */}
              <p className="text-gray-700 mb-4">
                <span className="font-semibold">Date:</span>{" "}
                {new Date(order.createdAt).toLocaleDateString()}
              </p>

              {/* Product Items */}
              <div className="space-y-4 border-t pt-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 rounded object-cover"
                    />

                    <div>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="text-gray-700">₹{item.price}</p>
                      <p className="text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total & Payment */}
              <div className="mt-4 flex justify-between items-center border-t pt-3">
                <h3 className="font-semibold text-lg">
                  Total: ₹{order.totalAmount}
                </h3>
                <p className="text-gray-600 text-sm">
                  Method: {order.paymentMethod.toUpperCase()}
                </p>
              </div>

              {/* Mark Delivered Button */}
              {order.status !== "delivered" && (
                <button
                  onClick={() => markDelivered(order._id)}
                  className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                >
                  Mark Delivered
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SupplierOrders;
