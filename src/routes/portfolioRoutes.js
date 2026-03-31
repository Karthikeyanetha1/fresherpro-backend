const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { createOrUpdatePortfolio, getMyPortfolio, getPublicPortfolio, deletePortfolio } = require("../controllers/portfolioController");

router.post("/", protect, createOrUpdatePortfolio);
router.get("/me", protect, getMyPortfolio);
router.delete("/", protect, deletePortfolio);
router.get("/:username", getPublicPortfolio);

module.exports = router;
