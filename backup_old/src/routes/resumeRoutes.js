const express = require("express");
const router = express.Router();
const {
  createResume,
  getMyResumes,
  getResumeById,
  updateResume,
  deleteResume,
  duplicateResume,
} = require("../controllers/resumeController");
const { protect } = require("../middleware/authMiddleware");

// All routes require authentication
router.use(protect);

router.route("/").post(createResume).get(getMyResumes);

router
  .route("/:id")
  .get(getResumeById)
  .put(updateResume)
  .delete(deleteResume);

router.post("/:id/duplicate", duplicateResume);

module.exports = router;
