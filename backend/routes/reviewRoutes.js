
const express = require("express");
const router = express.Router();

const {
  createReview,
  getAllReviews,
  getReviewById,
  getProviderReviews,
  updateReview,
  deleteReview
} = require("../controllers/reviewController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get("/", getAllReviews);
router.get("/provider/:providerId", getProviderReviews);
router.get("/:id", getReviewById);

router.post("/", authMiddleware, authorizeRoles("user"), createReview);
router.put("/:id", authMiddleware, authorizeRoles("user", "admin"), updateReview);
router.delete("/:id", authMiddleware, authorizeRoles("user", "admin"), deleteReview);

module.exports = router;
