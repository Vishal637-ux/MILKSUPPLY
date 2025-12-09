// src/pages/admin/AdminSuppliers.jsx
import React, { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";

const AdminSuppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    fetch("https://milksupply-backend.onrender.com/api/admin/suppliers", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setSuppliers(d.suppliers || []));
  }, []);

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
          <h1 className="text-2xl font-bold mb-6">Suppliers</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suppliers.map((s) => (
              <div key={s._id} className="bg-white p-4 rounded shadow">
                <div className="font-semibold">{s.name || s.email}</div>
                <div className="text-sm text-gray-600">
                  Phone: {s.phone || "-"}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminSuppliers;
