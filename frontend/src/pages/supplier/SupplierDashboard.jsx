import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const SupplierDashboard = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Dashboard Header */}
      <div className="px-6 py-6">
        <h1 className="text-3xl font-bold">Supplier Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Manage milk supply, daily deliveries, and track customer orders.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 pb-10">
        {/* Card 1 */}
        <div className="p-6 bg-white shadow rounded-xl hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Add Today's Milk Stock</h3>
          <p className="text-gray-600 mb-4">
            Update available liters for delivery.
          </p>
          {/* <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Add Stock
          </button> */}
          <button
            onClick={() => (window.location.href = "/supplier/add-stock")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Add Stock
          </button>
        </div>

        {/* Card 2 */}
        <div className="p-6 bg-white shadow rounded-xl hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Customer Orders</h3>
          <p className="text-gray-600 mb-4">
            View and manage customer milk orders.
          </p>
          {/* <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
            View Orders
          </button> */}
          <button
            onClick={() => (window.location.href = "/supplier/orders")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            View Orders
          </button>
        </div>

        {/* Card 3 */}
        <div className="p-6 bg-white shadow rounded-xl hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">STOCK STATUS</h3>
          <p className="text-gray-600 mb-4">
        
          </p>
          <button
            onClick={() => (window.location.href = "/supplier/stock")}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            View Stock
          </button>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SupplierDashboard;
