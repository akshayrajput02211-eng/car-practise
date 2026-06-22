import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

const SELL_BACK_PERCENTAGE = 0.7;

const calculateFinalPrice = (product, selectedConfig) => {
  let total = product.basePrice;

  for (const choice of selectedConfig) {
    const part = product.customizableParts.find((p) => p.partName === choice.partName);
    if (!part) {
      throw new Error(`Invalid part: ${choice.partName}`);
    }

    const option = part.availableOptions.find((o) => o.colorName === choice.colorName);
    if (!option) {
      throw new Error(`Invalid color "${choice.colorName}" for part "${choice.partName}"`);
    }

    total += option.priceModifier;
  }

  return total;
};

const buyCar = async (req, res) => {
  try {
    const { productId, selectedConfig } = req.body;

    if (!productId || !Array.isArray(selectedConfig)) {
      return res.status(400).json({ message: "productId and selectedConfig are required" });
    }

    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({ message: "Product not found" });
    }

    let finalPrice;
    try {
      finalPrice = calculateFinalPrice(product, selectedConfig);
    } catch (err) {
      return res.status(400).json({ message: err.message });
    }

    const user = await User.findById(req.user._id);

    if (user.walletBalance < finalPrice) {
      return res.status(400).json({
        message: "Insufficient coins. Watch an ad or claim your daily bonus to earn more.",
      });
    }

    user.walletBalance -= finalPrice;
    await user.save();

    const order = await Order.create({
      user: user._id,
      product: product._id,
      selectedConfig,
      finalPrice,
      status: "owned",
    });

    res.status(201).json({
      message: "Car purchased successfully!",
      order,
      walletBalance: user.walletBalance,
    });
  } catch (error) {
    res.status(500).json({ message: "Purchase failed", error: error.message });
  }
};

const sellCar = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You do not own this car" });
    }

    if (order.status === "sold") {
      return res.status(400).json({ message: "This car is already sold" });
    }

    const refundAmount = Math.floor(order.finalPrice * SELL_BACK_PERCENTAGE);

    const user = await User.findById(req.user._id);
    user.walletBalance += refundAmount;
    await user.save();

    order.status = "sold";
    order.soldAt = new Date();
    await order.save();

    res.status(200).json({
      message: `Car sold for ${refundAmount} coins!`,
      walletBalance: user.walletBalance,
      order,
    });
  } catch (error) {
    res.status(500).json({ message: "Sell failed", error: error.message });
  }
};

const getMyGarage = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
      status: "owned",
    })
      .populate("product", "name modelUrl thumbnailUrl customizableParts")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch garage", error: error.message });
  }
};

const getOrderHistory = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("product", "name modelUrl thumbnailUrl")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch order history", error: error.message });
  }
};

export { buyCar, sellCar, getMyGarage, getOrderHistory };