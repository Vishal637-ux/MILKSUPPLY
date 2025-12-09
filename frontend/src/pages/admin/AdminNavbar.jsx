// src/components/admin/AdminNavbar.jsx
import React from "react";

const AdminNavbar = ({ onLogout }) => {
  return (
    <div className="w-full bg-white shadow px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <img src="/logo192.png" alt="logo" className="w-8" />
        <h1 className="text-xl font-bold">Admin Panel</h1>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-gray-600">Admin</span>
        <button onClick={onLogout} className="bg-red-500 text-white px-3 py-1 rounded">
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminNavbar;
