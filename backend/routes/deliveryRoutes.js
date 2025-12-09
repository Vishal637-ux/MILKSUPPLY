import express from "express";
import {
  createDelivery,
  getDeliveryStatus,
  updateDelivery,
} from "../controllers/deliveryController.js";

const router = express.Router();

router.post("/create", createDelivery); // add new delivery record
router.get("/status/:customerId", getDeliveryStatus); // fetch delivery info
router.put("/update/:customerId", updateDelivery); // update delivery status

export default router;
