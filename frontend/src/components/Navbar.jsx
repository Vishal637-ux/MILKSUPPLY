import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/milk.png";
import Sidebar from "./Sidebar";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <nav className="w-full flex  items-center justify-between px-6 py-4 shadow bg-white relative">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="logo" className="w-20" />
          <h1 className="text-xl font-bold">Milk Supply</h1>
        </div>

        {/* HOME */}
        <Link to="/" className="text-gray-700 hover:text-black">
          Home
        </Link>

        <Link to="/products" className="text-gray-700 hover:text-black">
          Products
        </Link>

        <Link to="/cart" className="text-gray-700 hover:text-black">
          Cart
        </Link>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-6">
          {/* BEFORE LOGIN */}
          {!isLoggedIn && (
            <>
              <Link to="/login" className="text-gray-700 hover:text-black">
                Login
              </Link>

              <Link
                to="/register"
                className="text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Register
              </Link>
            </>
          )}

          {/* AFTER LOGIN */}
          {isLoggedIn && (
            <>
              {/* ROLE-BASED DASHBOARD */}
              {user?.role === "customer" && (
                <Link
                  to="/customer/dashboard"
                  className="text-gray-700 hover:text-black"
                >
                  Dashboard
                </Link>
              )}

              {user?.role === "supplier" && (
                <Link
                  to="/supplier/dashboard"
                  className="text-gray-700 hover:text-black"
                >
                  Dashboard
                </Link>
              )}

              {user?.role === "admin" && (
                <Link to="/admin" className="text-gray-700 hover:text-black">
                  Admin
                </Link>
              )}

              {/* Username */}
              <p className="font-semibold text-blue-700">{user?.name}</p>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="text-white bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>

              {/* Sidebar icon */}
              <div
                className="cursor-pointer text-3xl"
                onClick={() => setOpen(true)}
              >
                ☰
              </div>
            </>
          )}
        </div>
      </nav>

      <Sidebar open={open} setOpen={setOpen} />
    </>
  );
};

export default Navbar;
