// import React, { useState } from "react";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";

// const AddStock = () => {
//   const [liters, setLiters] = useState("");
//   const supplierId = "SUPPLIER_001"; // later from login

//   const handleSubmit = async () => {
//     if (!liters) return alert("Please enter liters");

//     const stockData = {
//       supplierId,
//       liters: Number(liters),
//     };

//     const res = await fetch("http://localhost:5000/api/stock/add", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(stockData),
//     });

//     const data = await res.json();

//     if (data.success) {
//       alert("Stock Added Successfully!");
//       window.location.href = "/supplier/dashboard";
//     } else {
//       alert("Failed to update stock");
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col bg-gray-50">
//       <Navbar />

//       <div className="px-6 py-10 max-w-xl mx-auto bg-white shadow rounded-xl">
//         <h1 className="text-2xl font-bold mb-4">Add Today's Milk Stock</h1>
//         <p className="text-gray-600 mb-6">
//           Enter the number of liters available for delivery today.
//         </p>

//         <input
//           type="number"
//           value={liters}
//           onChange={(e) => setLiters(e.target.value)}
//           placeholder="Enter liters..."
//           className="w-full border px-4 py-2 rounded-lg mb-4"
//         />

//         <button
//           onClick={handleSubmit}
//           className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
//         >
//           Submit Stock
//         </button>

//         <button
//           onClick={() => (window.location.href = "/supplier/dashboard")}
//           className="w-full mt-3 bg-gray-400 text-white py-3 rounded-lg hover:bg-gray-500"
//         >
//           Cancel
//         </button>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default AddStock;
import React, { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const AddStock = () => {
  const [liters, setLiters] = useState("");
  const [product, setProduct] = useState("");

  const supplierId = "SUPPLIER_001"; // later from login

  const products = [
    { name: "Buffalo Milk" },
    { name: "Cow Milk" },
    { name: "Paneer" },
    { name: "Curd" },
    { name: "Ghee" },
    { name: "Buttermilk" },
  ];

  const handleSubmit = async () => {
    if (!product) return alert("Please select a product!");
    if (!liters) return alert("Please enter stock quantity!");

    const stockData = {
      supplierId,
      product,
      liters: Number(liters),
    };

    const res = await fetch("https://milksupply-backend.onrender.com/api/stock/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(stockData),
    });

    const data = await res.json();

    if (data.success) {
      alert("Stock Added Successfully!");
      window.location.href = "/supplier/dashboard";
    } else {
      alert("Failed to update stock");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="px-6 py-10 max-w-xl mx-auto bg-white shadow rounded-xl">
        <h1 className="text-2xl font-bold mb-4">Add Product Stock</h1>
        <p className="text-gray-600 mb-6">
          Select product and enter available quantity for today.
        </p>

        {/* Product Dropdown */}
        <label className="font-semibold">Select Product</label>
        <select
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          className="w-full border px-4 py-2 rounded-lg mb-4"
        >
          <option value="">-- Select Product --</option>
          {products.map((p, i) => (
            <option key={i} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>

        {/* Quantity Input */}
        <label className="font-semibold">Enter Quantity (Liters/Units)</label>
        <input
          type="number"
          value={liters}
          onChange={(e) => setLiters(e.target.value)}
          placeholder="Enter quantity..."
          className="w-full border px-4 py-2 rounded-lg mb-4"
        />

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Submit Stock
        </button>

        <button
          onClick={() => (window.location.href = "/supplier/dashboard")}
          className="w-full mt-3 bg-gray-400 text-white py-3 rounded-lg hover:bg-gray-500"
        >
          Cancel
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default AddStock;
