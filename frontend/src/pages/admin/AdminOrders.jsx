// src/pages/admin/AdminOrders.jsx
import React, { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    fetch("https://milksupply-backend.onrender.com/api/admin/orders", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setOrders(d.orders || []));
  }, []);

  const updateStatus = async (id, status) => {
    await fetch(
      `https://milksupply-backend.onrender.com/api/admin/orders/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      }
    );
    // reload
    const res = await fetch(
      "https://milksupply-backend.onrender.com/api/admin/orders",
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    const data = await res.json();
    setOrders(data.orders || []);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar
        onLogout={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
      />
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-8">
          <h1 className="text-2xl font-bold mb-6">All Orders</h1>
          <div className="space-y-4">
            {orders.map((o) => (
              <div
                key={o._id}
                className="bg-white p-4 rounded shadow flex items-center gap-4"
              >
                <img
                  src={o.image}
                  alt={o.title}
                  className="w-24 h-24 object-cover rounded"
                />
                <div className="flex-1">
                  <div className="font-semibold">
                    {o.title} — ₹{o.price}
                  </div>
                  <div className="text-sm text-gray-600">
                    Customer: {o.userId}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <select
                    defaultValue={o.status || "pending"}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <button
                    onClick={() => updateStatus(o._id, "delivered")}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Mark Delivered
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminOrders;
