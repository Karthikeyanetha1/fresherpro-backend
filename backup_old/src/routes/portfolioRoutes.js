const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  createOrUpdatePortfolio,
  getMyPortfolio,
  getPublicPortfolio,
  deletePortfolio,
  generateFromPrompt,
} = require("../controllers/portfolioController");

// Protected routes (require authentication)
router.post("/generate-prompt", protect, generateFromPrompt);
router.post("/", protect, createOrUpdatePortfolio);
router.get("/me", protect, getMyPortfolio);
router.delete("/", protect, deletePortfolio);

// Public route (no auth required)
router.get("/:username", getPublicPortfolio);

module.exports = router;
