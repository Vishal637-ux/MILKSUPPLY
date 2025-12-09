// import React from "react";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";

// const DeliveryTracking = () => {
//   // Dummy delivery data (later replace with API)
//   const delivery = {
//     status: "On the Way", // Pending | On the Way | Delivered | Missed
//     estimatedTime: "30 minutes",
//     deliveryPerson: "Rahul Patil",
//     vehicle: "Scooter MH-12 AB 4567",
//     deliveredAt: null,
//   }; 

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col">
//       <Navbar />

//       {/* Header */}
//       <div className="px-6 py-6">
//         <h1 className="text-3xl font-bold">Delivery Tracking</h1>
//         <p className="text-gray-600 mt-2">
//           Track your milk delivery in real-time.
//         </p>
//       </div>

//       {/* Card Section */}
//       <div className="px-6 pb-12 max-w-3xl mx-auto">
//         <div className="bg-white p-6 shadow rounded-2xl">

//           {/* Status */}
//           <h3 className="text-xl font-semibold mb-4">Current Status</h3>

//           {delivery.status === "Pending" && (
//             <p className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-lg inline-block">
//               🚚 Delivery Pending
//             </p>
//           )}

//           {delivery.status === "On the Way" && (
//             <p className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg inline-block">
//               🛵 Out for Delivery
//             </p>
//           )}

//           {delivery.status === "Delivered" && (
//             <p className="bg-green-100 text-green-700 px-4 py-2 rounded-lg inline-block">
//               ✔ Delivered
//             </p>
//           )}

//           {delivery.status === "Missed" && (
//             <p className="bg-red-100 text-red-700 px-4 py-2 rounded-lg inline-block">
//               ❌ Missed Delivery
//             </p>
//           )}

//           {/* Progress Bar */}
//           <div className="w-full mt-6">
//             <div className="h-2 w-full bg-gray-200 rounded-full">
//               <div
//                 className={`h-2 rounded-full ${
//                   delivery.status === "Pending"
//                     ? "bg-yellow-500 w-1/4"
//                     : delivery.status === "On the Way"
//                     ? "bg-blue-600 w-3/4"
//                     : delivery.status === "Delivered"
//                     ? "bg-green-600 w-full"
//                     : "bg-red-600 w-0"
//                 }`}
//               ></div>
//             </div>
//           </div>

//           {/* Estimated Time */}
//           {delivery.status !== "Delivered" && (
//             <p className="text-gray-700 mt-4">
//               <span className="font-semibold">Estimated Time:</span>{" "}
//               {delivery.estimatedTime}
//             </p>
//           )}

//           {/* Delivery Person */}
//           <div className="mt-6">
//             <h3 className="text-lg font-semibold mb-2">Delivery Person</h3>
//             <p className="text-gray-700">
//               <span className="font-semibold">Name:</span>{" "}
//               {delivery.deliveryPerson}
//             </p>
//             <p className="text-gray-700">
//               <span className="font-semibold">Vehicle:</span>{" "}
//               {delivery.vehicle}
//             </p>
//           </div>

//           {/* Delivered Time */}
//           {delivery.status === "Delivered" && (
//             <p className="text-gray-700 mt-4">
//               <span className="font-semibold">Delivered At:</span>{" "}
//               {delivery.deliveredAt || "Today, 6:45 AM"}
//             </p>
//           )}
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default DeliveryTracking;
import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import axios from "axios";

const DeliveryTracking = () => {
  const [delivery, setDelivery] = useState(null);

  const customerId = localStorage.getItem("userId"); // store userId on login

  // Fetch from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://milksupply-backend.onrender.com/api/delivery/status/${customerId}`
        );
        setDelivery(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  if (!delivery) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading delivery status...
      </div>
    );
  }

  // Progress logic
  const getProgress = () => {
    switch (delivery.status) {
      case "Pending":
        return "w-1/4 bg-yellow-500";
      case "On the Way":
        return "w-3/4 bg-blue-600";
      case "Delivered":
        return "w-full bg-green-600";
      case "Missed":
        return "w-0 bg-red-600";
      default:
        return "w-0";
    }
  };

  // Status badge UI
  const getStatusUI = () => {
    switch (delivery.status) {
      case "Pending":
        return (
          <p className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-lg inline-block">
            🚚 Delivery Pending
          </p>
        );
      case "On the Way":
        return (
          <p className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg inline-block">
            🛵 Out for Delivery
          </p>
        );
      case "Delivered":
        return (
          <p className="bg-green-100 text-green-700 px-4 py-2 rounded-lg inline-block">
            ✔ Delivered
          </p>
        );
      case "Missed":
        return (
          <p className="bg-red-100 text-red-700 px-4 py-2 rounded-lg inline-block">
            ❌ Missed Delivery
          </p>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="px-6 py-6">
        <h1 className="text-3xl font-bold">Delivery Tracking</h1>
        <p className="text-gray-600 mt-2">Track your milk delivery in real-time.</p>
      </div>

      {/* Card */}
      <div className="px-6 pb-12 max-w-3xl mx-auto">
        <div className="bg-white p-6 shadow rounded-2xl">

          <h3 className="text-xl font-semibold mb-4">Current Status</h3>

          {getStatusUI()}

          {/* Progress Bar */}
          <div className="w-full mt-6">
            <div className="h-2 w-full bg-gray-200 rounded-full">
              <div className={`h-2 rounded-full ${getProgress()}`}></div>
            </div>
          </div>

          {/* Estimated Time */}
          {delivery.status !== "Delivered" && (
            <p className="text-gray-700 mt-4">
              <span className="font-semibold">Estimated Time:</span>{" "}
              {delivery.estimatedTime} minutes
            </p>
          )}

          {/* Delivery Person */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Delivery Person</h3>
            <p className="text-gray-700">
              <span className="font-semibold">Name:</span>{" "}
              {delivery.deliveryPerson?.name}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Vehicle:</span>{" "}
              {delivery.deliveryPerson?.vehicle}
            </p>
          </div>

          {/* Delivered Time */}
          {delivery.status === "Delivered" && (
            <p className="text-gray-700 mt-4">
              <span className="font-semibold">Delivered At:</span>{" "}
              {delivery.deliveredAt || "Today"}
            </p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DeliveryTracking;
