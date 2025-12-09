// src/pages/admin/AdminCustomers.jsx
import React, { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    fetch("https://milksupply-backend.onrender.com/api/admin/customers", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setCustomers(d.customers || []));
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete customer?")) return;
    await fetch(`http://localhost:5000/api/admin/customers/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setCustomers(customers.filter((c) => c._id !== id));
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
          <h1 className="text-2xl font-bold mb-6">Customers</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customers.map((c) => (
              <div key={c._id} className="bg-white p-4 rounded shadow">
                <div className="font-semibold">{c.name || c.email}</div>
                <div className="text-sm text-gray-600">{c.email}</div>
                <div className="mt-3">
                  <button
                    onClick={() => remove(c._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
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

export default AdminCustomers;
