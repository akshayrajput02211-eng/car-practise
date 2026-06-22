import Product from "../models/Product.js";
import Order from "../models/Order.js";

const createProduct = async (req, res) => {
  try {
    const { name, description, basePrice, modelUrl, thumbnailUrl, customizableParts } = req.body;

    if (!name || basePrice === undefined) {
      return res.status(400).json({ message: "name and basePrice are required" });
    }

    const product = await Product.create({
      name,
      description,
      basePrice,
      modelUrl: modelUrl || "",
      thumbnailUrl: thumbnailUrl || "",
      customizableParts: customizableParts || [],
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to create product", error: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const updatableFields = [
      "name",
      "description",
      "basePrice",
      "modelUrl",
      "thumbnailUrl",
      "customizableParts",
      "isActive",
    ];

    updatableFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    await product.save();
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to update product", error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.isActive = false;
    await product.save();

    res.status(200).json({ message: "Product deactivated" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete product", error: error.message });
  }
};

const getAllProductsAdmin = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products", error: error.message });
  }
};

const getAllOrdersAdmin = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("product", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};

export {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProductsAdmin,
  getAllOrdersAdmin,
};