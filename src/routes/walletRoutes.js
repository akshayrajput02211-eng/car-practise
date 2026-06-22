import express from "express";
import { getWallet, watchAd, claimDailyBonus } from "../controllers/walletController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getWallet);
router.post("/watch-ad", protect, watchAd);
router.post("/daily-bonus", protect, claimDailyBonus);

export default router;