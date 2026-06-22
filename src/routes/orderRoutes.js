import express from "express";
import {
  buyCar,
  sellCar,
  getMyGarage,
  getOrderHistory,
} from "../controllers/orderController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/buy", protect, buyCar);
router.post("/:id/sell", protect, sellCar);
router.get("/my-garage", protect, getMyGarage);
router.get("/history", protect, getOrderHistory);

export default router;