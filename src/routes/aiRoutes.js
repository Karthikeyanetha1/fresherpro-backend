const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { generateSummary } = require("../controllers/aiController");

router.use(protect);
router.post("/generate-summary", generateSummary);

module.exports = router;
