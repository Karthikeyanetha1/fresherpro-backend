const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  generateSummary,
  improveSummary,
  generateATSKeywords,
} = require("../controllers/aiController");

// All AI routes require authentication
router.use(protect);

router.post("/generate-summary", generateSummary);
router.post("/improve-summary", improveSummary);
router.post("/ats-keywords", generateATSKeywords);

module.exports = router;
