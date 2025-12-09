// src/components/admin/AdminSidebar.jsx
import React from "react";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <aside className="w-64 bg-white border-r p-4">
      <nav className="flex flex-col gap-2">
        <Link to="/admin" className="py-2 px-3 rounded hover:bg-gray-100">Dashboard</Link>
        <Link to="/admin/orders" className="py-2 px-3 rounded hover:bg-gray-100">Orders</Link>
        <Link to="/admin/customers" className="py-2 px-3 rounded hover:bg-gray-100">Customers</Link>
        <Link to="/admin/suppliers" className="py-2 px-3 rounded hover:bg-gray-100">Suppliers</Link>
        <Link to="/admin/products" className="py-2 px-3 rounded hover:bg-gray-100">Products</Link>
        <Link to="/admin/stock" className="py-2 px-3 rounded hover:bg-gray-100">Stock</Link>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
