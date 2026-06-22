import mongoose from "mongoose";

const selectedConfigSchema = new mongoose.Schema(
  {
    partName: { type: String, required: true },
    colorName: { type: String, required: true },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    selectedConfig: [selectedConfigSchema],
    finalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ["owned", "sold"],
      default: "owned",
    },
    soldAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;