import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useAuth } from "../../context/AuthContext";

const CustomerOrders = () => {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();

  const userId = user?._id;

  useEffect(() => {
    if (!userId) return;

    fetch(`https://milksupply-backend.onrender.com/api/orders/user/${userId}`)
      .then((res) => res.json())
      .then((data) => setOrders(data.orders || []));
  }, [userId]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="px-6 py-10">
        <h1 className="text-3xl font-bold mb-6">My Orders</h1>

        {/* All Orders */}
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

                {/* Status Badge */}
                <span
                  className={`px-3 py-1 rounded-lg text-sm ${
                    order.status === "delivered"
                      ? "bg-green-100 text-green-700"
                      : order.status === "paid"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.status.toUpperCase()}
                </span>
              </div>

              {/* Order Date */}
              <p className="text-gray-600 mb-4">
                Ordered On: {new Date(order.createdAt).toLocaleDateString()}
              </p>

              {/* Product List */}
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center gap-4 border-b pb-3"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 rounded-lg object-cover"
                    />

                    <div>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="text-gray-600">Price: ₹{item.price}</p>
                      <p className="text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total Section */}
              <div className="mt-4 border-t pt-3 flex justify-between items-center">
                <p className="text-lg font-semibold">
                  Total Amount: ₹{order.totalAmount}
                </p>

                <p className="text-gray-700 text-sm">
                  Payment: {order.paymentMethod.toUpperCase()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CustomerOrders;
