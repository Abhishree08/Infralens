const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "project",
      required: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },

    feedback: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// 🔥 ek user ek project ko ek hi baar rate kare
ratingSchema.index({ projectId: 1, userId: 1 }, { unique: true });

module.exports = mongoose.model("rating", ratingSchema);