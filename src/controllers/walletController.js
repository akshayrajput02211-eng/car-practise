import User from "../models/User.js";

const AD_REWARD = 200;
const AD_COOLDOWN_MS = 5 * 60 * 1000;
const DAILY_BONUS = 100;

const getWallet = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    let adCooldownRemainingMs = 0;
    if (user.lastAdWatchedAt) {
      const elapsed = Date.now() - user.lastAdWatchedAt.getTime();
      adCooldownRemainingMs = Math.max(0, AD_COOLDOWN_MS - elapsed);
    }

    res.status(200).json({
      walletBalance: user.walletBalance,
      adCooldownRemainingMs,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch wallet", error: error.message });
  }
};

const watchAd = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user.lastAdWatchedAt) {
      const elapsed = Date.now() - user.lastAdWatchedAt.getTime();
      if (elapsed < AD_COOLDOWN_MS) {
        const remainingMs = AD_COOLDOWN_MS - elapsed;
        return res.status(429).json({
          message: `Please wait ${Math.ceil(remainingMs / 1000)}s before watching another ad`,
          remainingMs,
        });
      }
    }

    user.walletBalance += AD_REWARD;
    user.lastAdWatchedAt = new Date();
    await user.save();

    res.status(200).json({
      message: `+${AD_REWARD} coins earned!`,
      walletBalance: user.walletBalance,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to process ad reward", error: error.message });
  }
};

const claimDailyBonus = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user.lastDailyBonusAt) {
      const lastClaim = new Date(user.lastDailyBonusAt);
      const now = new Date();
      const isSameDay =
        lastClaim.getFullYear() === now.getFullYear() &&
        lastClaim.getMonth() === now.getMonth() &&
        lastClaim.getDate() === now.getDate();

      if (isSameDay) {
        return res.status(429).json({ message: "Daily bonus already claimed today" });
      }
    }

    user.walletBalance += DAILY_BONUS;
    user.lastDailyBonusAt = new Date();
    await user.save();

    res.status(200).json({
      message: `+${DAILY_BONUS} daily bonus coins!`,
      walletBalance: user.walletBalance,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to process daily bonus", error: error.message });
  }
};

export { getWallet, watchAd, claimDailyBonus };