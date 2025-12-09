import React, { useEffect, useState } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";
import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";

const AdminDashboard = () => {

  // -----------------------------
  // HOOKS MUST BE AT TOP
  // -----------------------------
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [error, setError] = useState(null);

  const { user, isLoggedIn, logout } = useAuth();

  // -----------------------------
  // FETCH ADMIN STATS
  // -----------------------------
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("https://milksupply-backend.onrender.com/api/admin/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (!data.success) {
          setError("Failed to load dashboard data.");
        } else {
          setStats(data);
        }
      } catch (err) {
        setError("Server error. Please try again.", err);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, []);

  // -----------------------------
  // ADMIN PROTECTION (AFTER HOOKS)
  // -----------------------------
  if (!isLoggedIn) return <Navigate to="/login" />;

  if (user?.role !== "admin") {
    return (
      <p className="text-center text-red-600 mt-10 text-xl">
        ❌ Unauthorized — Admin access required
      </p>
    );
  }

  // -----------------------------
  // UI RENDER
  // -----------------------------
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar onLogout={logout} />

      <div className="flex">
        <AdminSidebar />

        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

          {/* ERROR */}
          {error && (
            <p className="text-red-600 bg-red-100 p-3 rounded mb-4">{error}</p>
          )}

          {/* LOADING */}
          {loadingStats && !error && (
            <p className="text-gray-600">Loading statistics...</p>
          )}

          {/* STATS */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-4 rounded shadow">
                <div className="text-sm text-gray-500">Customers</div>
                <div className="text-2xl font-bold">
                  {stats.customersCount}
                </div>
              </div>

              <div className="bg-white p-4 rounded shadow">
                <div className="text-sm text-gray-500">Suppliers</div>
                <div className="text-2xl font-bold">
                  {stats.suppliersCount}
                </div>
              </div>

              <div className="bg-white p-4 rounded shadow">
                <div className="text-sm text-gray-500">Orders</div>
                <div className="text-2xl font-bold">
                  {stats.ordersCount}
                </div>
              </div>

              <div className="bg-white p-4 rounded shadow">
                <div className="text-sm text-gray-500">Revenue</div>
                <div className="text-2xl font-bold">
                  ₹{stats.revenue}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
