import mongoose from "mongoose";

const deliverySchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  status: {
    type: String,
    enum: ["Pending", "On the Way", "Delivered", "Missed"],
    default: "Pending",
  },

  estimatedTime: { type: Number, default: 45 }, // minutes

  deliveryPerson: {
    name: String,
    vehicle: String,
  },

  deliveredAt: {
    type: String,
    default: null,
  },
});

export default mongoose.model("DeliveryTracking", deliverySchema);
