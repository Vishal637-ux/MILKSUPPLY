// import mongoose from "mongoose";

// const stockSchema = new mongoose.Schema({
//   supplierId: String,
//   liters: Number,
//   date: { type: Date, default: Date.now }
// });

// export default mongoose.model("Stock", stockSchema);
import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
  supplierId: String,
  product: String,
  liters: Number,
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Stock", stockSchema);

