import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const CustomerProfile = () => {
  const [user, setUser] = useState({
    name: "Vishal Bhelave",
    email: "vishal@example.com",
    phone: "9876543210",
    address: "Pune, Maharashtra",
  });

  // Generic update function
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="px-6 py-6">
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-gray-600 mt-2">
          View and update your profile details.
        </p>
      </div>

      {/* Profile Card */}
      <div className="px-6 pb-12 max-w-3xl mx-auto">
        <div className="bg-white p-6 shadow rounded-2xl">

          {/* Profile Form */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {/* Full Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                className="w-full border px-4 py-2 rounded-lg focus:ring focus:ring-blue-300 focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="w-full border px-4 py-2 rounded-lg focus:ring focus:ring-blue-300 focus:outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Phone Number</label>
              <input
                type="text"
                name="phone"
                value={user.phone}
                onChange={handleChange}
                className="w-full border px-4 py-2 rounded-lg focus:ring focus:ring-blue-300 focus:outline-none"
              />
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label className="block text-gray-700 font-semibold mb-1">Address</label>
              <textarea
                name="address"
                value={user.address}
                onChange={handleChange}
                className="w-full border px-4 py-2 rounded-lg focus:ring focus:ring-blue-300 focus:outline-none"
                rows="3"
              ></textarea>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-6">
            <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
              Save Changes
            </button>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CustomerProfile;
