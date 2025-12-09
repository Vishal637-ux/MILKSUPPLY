import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useAuth } from "../../context/AuthContext";

const Subscriptions = () => {
  const [plan, setPlan] = useState("daily");
  const [quantity, setQuantity] = useState(1);
  const [existingSub, setExistingSub] = useState(null);
  const { user } = useAuth();

  const userId = user?._id;

  // ------------------------------
  // FETCH EXISTING SUBSCRIPTION
  // ------------------------------
  useEffect(() => {
    if (!userId) return;

    const fetchSubscription = async () => {
      const res = await fetch(
        `https://milksupply-backend.onrender.com/api/subscriptions/user/${userId}`
      );
      const data = await res.json();

      if (data.success && data.subs.length > 0) {
        setExistingSub(data.subs[0]); // use first subscription
      }
    };

    fetchSubscription();
  }, [userId]);

  // -------------------------
  // HANDLE SUBSCRIBE
  // -------------------------
  const handleSubscribe = async () => {
    const cost =
      quantity * (plan === "daily" ? 30 : plan === "weekly" ? 35 : 40);

    const subscriptionData = {
      userId,
      planType: plan,
      quantity,
      cost,
      days:
        plan === "daily"
          ? []
          : plan === "weekly"
          ? ["Monday", "Thursday"]
          : ["1", "10", "20"],
    };

    const res = await fetch("https://milksupply-backend.onrender.com/api/subscriptions/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(subscriptionData),
    });

    const data = await res.json();

    if (data.success) {
      alert("Subscription Activated!");
      window.location.reload();
    } else {
      alert("Subscription failed!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="px-6 py-6">
        <h1 className="text-3xl font-bold">Milk Subscriptions</h1>
        <p className="text-gray-600 mt-2">Manage your subscription here.</p>
      </div>

      <div className="px-6 pb-12 max-w-3xl mx-auto">
        {/* ------------------------- */}
        {/* EXISTING SUBSCRIPTION UI */}
        {/* ------------------------- */}
        {existingSub ? (
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-bold text-green-700 text-center mb-4">
              Your Active Subscription
            </h2>

            <p className="text-gray-700">
              <strong>Plan:</strong> {existingSub.planType.toUpperCase()}
            </p>

            <p className="text-gray-700 mt-2">
              <strong>Quantity:</strong> {existingSub.quantity} Liter
            </p>

            <p className="text-gray-700 mt-2">
              <strong>Cost/Delivery:</strong> ₹{existingSub.cost}
            </p>

            {existingSub.days.length > 0 && (
              <p className="text-gray-700 mt-2">
                <strong>Days:</strong> {existingSub.days.join(", ")}
              </p>
            )}

            <button className="w-full bg-red-500 text-white py-3 rounded-lg mt-6 hover:bg-red-600">
              Cancel Subscription
            </button>
          </div>
        ) : (
          <>
            {/* ------------------------- */}
            {/* PLAN SELECTION (Original) */}
            {/* ------------------------- */}

            <div className="bg-white p-6 shadow rounded-xl mb-6">
              <h3 className="text-xl font-semibold mb-4">Choose Plan</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Daily */}
                <div
                  onClick={() => setPlan("daily")}
                  className={`cursor-pointer p-4 border rounded-xl text-center ${
                    plan === "daily"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-300"
                  }`}
                >
                  <h4 className="text-lg font-semibold">Daily</h4>
                  <p className="text-gray-600 mt-1">Milk delivered every day</p>
                </div>

                {/* Weekly */}
                <div
                  onClick={() => setPlan("weekly")}
                  className={`cursor-pointer p-4 border rounded-xl text-center ${
                    plan === "weekly"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-300"
                  }`}
                >
                  <h4 className="text-lg font-semibold">Weekly</h4>
                  <p className="text-gray-600 mt-1">Every Monday & Thursday</p>
                </div>

                {/* Monthly */}
                <div
                  onClick={() => setPlan("monthly")}
                  className={`cursor-pointer p-4 border rounded-xl text-center ${
                    plan === "monthly"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-300"
                  }`}
                >
                  <h4 className="text-lg font-semibold">Monthly</h4>
                  <p className="text-gray-600 mt-1">Choose days manually</p>
                </div>
              </div>
            </div>

            {/* Quantity */}
            <div className="bg-white p-6 shadow rounded-xl mb-6">
              <h3 className="text-xl font-semibold mb-4">Milk Quantity</h3>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                  className="bg-gray-300 px-3 py-1 rounded-lg"
                >
                  -
                </button>

                <span className="text-xl font-semibold">{quantity} Liter</span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="bg-gray-300 px-3 py-1 rounded-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white p-6 shadow rounded-xl">
              <h3 className="text-xl font-semibold mb-4">Summary</h3>

              <p className="text-gray-700">
                <strong>Plan:</strong>{" "}
                {plan.charAt(0).toUpperCase() + plan.slice(1)}
              </p>

              <p className="text-gray-700 mt-1">
                <strong>Quantity:</strong> {quantity} Liter
              </p>

              <p className="text-gray-700 mt-1">
                <strong>Estimated Cost:</strong> ₹
                {quantity *
                  (plan === "daily" ? 30 : plan === "weekly" ? 35 : 40)}
                /delivery
              </p>

              <button
                onClick={handleSubscribe}
                className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
              >
                Subscribe Now
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Subscriptions;
