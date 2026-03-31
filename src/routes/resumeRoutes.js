const express = require("express");
const router = express.Router();
const { createResume, getMyResumes, getResumeById, updateResume, deleteResume } = require("../controllers/resumeController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);
router.route("/").post(createResume).get(getMyResumes);
router.route("/:id").get(getResumeById).put(updateResume).delete(deleteResume);

module.exports = router;
