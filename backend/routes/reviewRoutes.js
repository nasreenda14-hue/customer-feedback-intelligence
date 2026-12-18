
const express = require("express");
const router = express.Router();

const {
  submitReview,
  getReviews,
  getReviewStats
} = require("../controllers/reviewController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Customer submits a review
router.post("/", authMiddleware, submitReview);

// Admin-only routes
router.get("/", authMiddleware, adminMiddleware, getReviews);
router.get("/stats", authMiddleware, adminMiddleware, getReviewStats);

module.exports = router;
