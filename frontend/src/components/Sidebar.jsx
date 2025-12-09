import React from "react";
import { Link } from "react-router-dom";

const Sidebar = ({ open, setOpen }) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl p-6 transform transition-transform duration-300 ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Close Button */}
      <button className="text-2xl mb-4" onClick={() => setOpen(false)}>
        ✖
      </button>

      <div className="flex flex-col gap-4">
        <Link
          to="/customer/dashboard"
          className="text-gray-700 hover:text-black"
        >
          Dashboard
        </Link>

        <Link to="/customer/orders" className="text-gray-700 hover:text-black">
          My Orders
        </Link>

        <Link
          to="/customer/subscriptions"
          className="text-gray-700 hover:text-black"
        >
          Subscriptions
        </Link>

        {/* <Link
          to="/customer/track-delivery"
          className="text-gray-700 hover:text-black"
        >
          Track Delivery
        </Link> */}

        <Link to="/customer/profile" className="text-gray-700 hover:text-black">
          Profile
        </Link>

        <Link to="/payment" className="text-gray-700 hover:text-black">
          Payment
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
