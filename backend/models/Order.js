import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },

    // 🛒 Multiple products inside one order
    items: [
      {
        productId: String,
        title: String,
        price: Number,
        image: String,
        quantity: {
          type: Number,
          default: 1,
        },
      },
    ],

    // Total of all items
    totalAmount: {
      type: Number,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: ["upi", "card", "cod"],
      default: "cod",
    },

    status: {
      type: String,
      enum: ["pending", "paid", "delivered"],
      default: "pending",
    },
  },
  { timestamps: true } // adds createdAt + updatedAt
);

export default mongoose.model("Order", orderSchema);
