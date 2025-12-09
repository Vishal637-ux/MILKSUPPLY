import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-white px-6 py-12 mt-auto">

      {/* MAIN CONTAINER */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold">Milk Supply</h2>
          <p className="text-gray-300 mt-2">Pure • Fresh • Delivered Daily</p>
          <p className="text-gray-400 mt-3 text-sm">
            We deliver high-quality farm-fresh milk every morning with consistency you can trust.
          </p>
        </div>

        {/* CUSTOMER CARE */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Customer Care</h3>
          <p className="flex items-center gap-2 text-gray-300">
            <FaPhoneAlt /> +91 93245 87610
          </p>
          <p className="flex items-center gap-2 text-gray-300 mt-1">
            <FaEnvelope /> support@milksupply.in
          </p>
          <p className="text-gray-400 mt-2 text-sm">Support: 6 AM – 10 PM</p>
        </div>

        {/* DELIVERY AREAS */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Delivery Areas</h3>
          <p className="flex items-center gap-2 text-gray-300">
            <FaMapMarkerAlt /> Mumbai
          </p>
          <p className="flex items-center gap-2 text-gray-300 mt-1">
            <FaMapMarkerAlt /> Pune
          </p>
          <p className="flex items-center gap-2 text-gray-300 mt-1">
            <FaMapMarkerAlt /> Nashik
          </p>
          <p className="flex items-center gap-2 text-gray-300 mt-1">
            <FaMapMarkerAlt /> Kolhapur
          </p>
        </div>

        {/* SOCIAL MEDIA */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Connect With Us</h3>
          <div className="flex gap-4 text-xl">
            <FaInstagram className="hover:text-pink-400 cursor-pointer" />
            <FaFacebook className="hover:text-blue-500 cursor-pointer" />
            <FaWhatsapp className="hover:text-green-400 cursor-pointer" />
          </div>
          <p className="text-gray-400 mt-3 text-sm">
            Stay updated with offers & delivery alerts.
          </p>
        </div>

      </div>

      {/* PURE GUARANTEE BAR */}
      <div className="text-center bg-gray-800 py-3 rounded-lg mt-10">
        <p className="text-gray-200 font-medium">
           100% Pure • Fresh • Lab Tested • Daily Morning Delivery
        </p>
      </div>

      {/* COPYRIGHT */}
      <div className="text-center pt-6 border-t border-gray-700 mt-8">
        <p className="text-sm text-gray-400">
          {new Date().getFullYear()} Milk Supply. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
