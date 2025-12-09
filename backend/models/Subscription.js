import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  planType: { type: String, required: true }, // daily, weekly, monthly
  quantity: { type: Number, required: true },
  days: { type: [String], default: [] }, // ["Monday", "Thursday"]
  cost: { type: Number, required: true },
  startDate: { type: Date, default: Date.now },
  status: { type: String, default: "active" }, // active / cancelled
});

export default mongoose.model("Subscription", subscriptionSchema);
