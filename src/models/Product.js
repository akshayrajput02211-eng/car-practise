import mongoose from "mongoose";

const partOptionSchema = new mongoose.Schema(
  {
    colorName: { type: String, required: true },
    priceModifier: { type: Number, default: 0 },
  },
  { _id: false }
);

const partSchema = new mongoose.Schema(
  {
    partName: { type: String, required: true },
    glbMeshName: { type: String, required: true },
    availableOptions: [partOptionSchema],
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    basePrice: { type: Number, required: true },
    modelUrl: { type: String, default: "" },
    thumbnailUrl: { type: String, default: "" },
    customizableParts: [partSchema],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;