const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  review: {
    type: String,
    required: true,
    trim: true
  },

  sentiment: {
    type: String,
    required: true,
    enum: ["positive", "negative", "neutral"]
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Review", reviewSchema);