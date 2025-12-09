import React from "react";
import { Link } from "react-router-dom";   // <-- Import Link
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const CustomerDashboard = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <Navbar />

      {/* Dashboard Header */}
      <div className="px-6 py-6">
        <h1 className="text-3xl font-bold">Customer Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Track your milk orders, subscriptions and delivery status.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 pb-10">

        {/* Card 1 */}
        <div className="p-6 bg-white shadow rounded-xl hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Your Orders</h3>
          <p className="text-gray-600 mb-4">View all your milk orders.</p>
          
          <Link to="/customer/orders">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              View Orders
            </button>
          </Link>
        </div>

        {/* Card 2 */}
        <div className="p-6 bg-white shadow rounded-xl hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Subscriptions</h3>
          <p className="text-gray-600 mb-4">
            Manage your weekly or monthly plans.
          </p>

          <Link to="/customer/subscriptions">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
              Manage
            </button>
          </Link>
        </div>

        {/* Card 3 */}
        <div className="p-6 bg-white shadow rounded-xl hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Delivery Status</h3>
          <p className="text-gray-600 mb-4">
            Track today’s milk delivery in real-time.
          </p>

          <Link to="/customer/track-delivery">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
              Track
            </button>
          </Link>
        </div>

      </div>

      <Footer />

    </div>
  );
};

export default CustomerDashboard;
