import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

import subscriptionRoutes from "./routes/subscriptionRoutes.js";
import stockRoutes from "./routes/stockRoutes.js";

import deliveryRoutes from "./routes/deliveryRoutes.js";
import customerOrderRoutes from "./routes/customerOrderRoutes.js";


// admin 
import adminAuth from "./routes/adminAuth.js";
import adminRoutes from "./routes/adminRoutes.js";
// Load .env variables
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/subscriptions", subscriptionRoutes);
app.use("/api/stock", stockRoutes);
app.use("/api/orders", customerOrderRoutes);
// admin
// public admin auth (login)
app.use("/api/admin/auth", adminAuth);

// protected admin API
app.use("/api/admin", adminRoutes);
// 
app.use("/api/delivery", deliveryRoutes);

// Start Server
app.listen(process.env.PORT || 5000, () =>
  console.log(`Server running on port ${process.env.PORT || 5000}`)
);
