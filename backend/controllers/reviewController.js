
const Review = require("../models/Review");

// Submit and analyze a review
const submitReview = async (req, res) => {
  try {
    const review = req.body.review;

    if (!review) {
      return res.status(400).json({ error: "Review is required" });
    }

    if (typeof review !== "string") {
      return res.status(400).json({ error: "Review must be a string" });
    }

    if (review.trim() === "") {
      return res.status(400).json({
        error: "Review cannot contain only spaces"
      });
    }

    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ review })
    });

    if (!response.ok) {
      if (response.status === 422) {
        return res.status(400).json({
          error: "Invalid review format"
        });
      }

      if (response.status === 500) {
        return res.status(502).json({
          error: "AI service failed"
        });
      }

      return res.status(502).json({
        error: "AI service returned an error"
      });
    }

    const result = await response.json();

    const savedReview = await Review.create({
      review: result.review,
      sentiment: result.sentiment
    });

    res.status(201).json({
      message: "Review analyzed and saved successfully",
      data: savedReview
    });

  } catch (error) {
    console.error("Error analyzing review:", error);

    if (error.name === "TypeError") {
      return res.status(503).json({
        error: "AI service is currently unavailable"
      });
    }

    res.status(500).json({
      error: "Internal Server Error"
    });
  }
};


// Get reviews with pagination
const getReviews = async (req, res) => {
  try {
    const page = req.query.page === undefined
      ? 1
      : Number(req.query.page);

    if (!Number.isInteger(page) || page < 1) {
      return res.status(400).json({
        error: "Page must be a positive integer"
      });
    }

    const limit = 10;
    const skip = (page - 1) * limit;

    const reviews = await Review.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalReviews = await Review.countDocuments();
    const totalPages = Math.ceil(totalReviews / limit);

    return res.status(200).json({
      message: "Reviews retrieved successfully",
      data: reviews,
      pagination: {
        currentPage: page,
        limit,
        totalReviews,
        totalPages
      }
    });

  } catch (error) {
    console.error("Error retrieving reviews:", error);

    res.status(500).json({
      error: "Internal Server Error"
    });
  }
};


// Get sentiment statistics
const getReviewStats = async (req, res) => {
  try {
    const stats = await Review.aggregate([
      {
        $group: {
          _id: "$sentiment",
          count: { $sum: 1 }
        }
      }
    ]);

    const positive = stats.find(item => item._id === "positive");
    const negative = stats.find(item => item._id === "negative");
    const neutral = stats.find(item => item._id === "neutral");

    const positiveReviews = positive ? positive.count : 0;
    const negativeReviews = negative ? negative.count : 0;
    const neutralReviews = neutral ? neutral.count : 0;

    const totalReviews =
      positiveReviews + negativeReviews + neutralReviews;

    const positivePercentage = Number(
      (totalReviews ? positiveReviews / totalReviews * 100 : 0).toFixed(2)
    );

    const negativePercentage = Number(
      (totalReviews ? negativeReviews / totalReviews * 100 : 0).toFixed(2)
    );

    const neutralPercentage = Number(
      (totalReviews ? neutralReviews / totalReviews * 100 : 0).toFixed(2)
    );

    res.status(200).json({
      message: "Stats retrieved successfully",
      data: {
        totalReviews,
        positive: positiveReviews,
        negative: negativeReviews,
        neutral: neutralReviews,
        positivePercentage,
        negativePercentage,
        neutralPercentage
      }
    });

  } catch (error) {
    console.error("Error retrieving stats:", error);

    res.status(500).json({
      error: "Internal Server Error"
    });
  }
};


module.exports = {
  submitReview,
  getReviews,
  getReviewStats
};
