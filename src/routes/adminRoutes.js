import express from "express";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProductsAdmin,
  getAllOrdersAdmin,
} from "../controllers/adminController.js";
import protect from "../middleware/authMiddleware.js";
import isAdmin from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/products", protect, isAdmin, createProduct);
router.put("/products/:id", protect, isAdmin, updateProduct);
router.delete("/products/:id", protect, isAdmin, deleteProduct);
router.get("/products", protect, isAdmin, getAllProductsAdmin);
router.get("/orders", protect, isAdmin, getAllOrdersAdmin);

export default router;