import DeliveryTracking from "../models/deliveryTracking.js";

// Create delivery entry (supplier will add new)
export const createDelivery = async (req, res) => {
  try {
    const delivery = new DeliveryTracking(req.body);
    await delivery.save();
    res.json({ success: true, delivery });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get delivery status for customer
export const getDeliveryStatus = async (req, res) => {
  try {
    const data = await DeliveryTracking.findOne({
      customerId: req.params.customerId,
    });

    res.json(data || { message: "No delivery data available" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update delivery status
export const updateDelivery = async (req, res) => {
  try {
    const updated = await DeliveryTracking.findOneAndUpdate(
      { customerId: req.params.customerId },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
