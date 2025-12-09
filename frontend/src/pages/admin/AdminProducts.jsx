// src/pages/admin/AdminProducts.jsx
import React, { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    fetch("https://milksupply-backend.onrender.com/api/admin/products", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []));
  }, []);

  const remove = async (id) => {
    if (!confirm("Delete product?")) return;
    await fetch(`https://milksupply-backend.onrender.com/api/admin/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setProducts(products.filter((p) => p._id !== id));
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
          <h1 className="text-2xl font-bold mb-6">Products</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map((p) => (
              <div key={p._id} className="bg-white p-4 rounded shadow">
                <img
                  src={p.image}
                  className="w-full h-40 object-cover rounded mb-2"
                  alt={p.title}
                />
                <div className="font-semibold">{p.title}</div>
                <div className="text-sm text-gray-600">₹{p.price}</div>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => remove(p._id)}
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

export default AdminProducts;
