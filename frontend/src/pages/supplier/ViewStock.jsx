import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const ViewStock = () => {
  const [stock, setStock] = useState([]);

  useEffect(() => {
    fetch("https://milksupply-backend.onrender.com/api/stock/all")
      .then((res) => res.json())
      .then((data) => setStock(data.stock));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="px-6 py-8">
        <h1 className="text-3xl font-bold mb-6">Available Stock</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stock.map((item) => (
            <div
              key={item._id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold">{item.product}</h2>
              <p className="text-gray-700 mt-1">
                <span className="font-semibold">Quantity:</span> {item.liters}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Supplier:</span>{" "}
                {item.supplierId}
              </p>
              <p className="text-gray-600 text-sm mt-2">
                Added: {new Date(item.date).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ViewStock;
