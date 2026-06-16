const express = require("express");
const router = express.Router();

const {
  addRating,
  getProjectRating,
  getAllProjectRatings,
  deleteRating,
} = require("../controllers/rating.controller");

const { authAdmin } = require("../middlewares/auth.middleware");


// 🟢 USER → ADD RATING
router.post("/", authAdmin, addRating);

// 🟡 USER → SINGLE PROJECT RATING
router.get("/project/:projectId", getProjectRating);

// 🔵 ADMIN → ALL PROJECT RATINGS
router.get("/summary",authAdmin, getAllProjectRatings);

// 🔴 ADMIN → DELETE
router.delete("/:id",authAdmin, deleteRating);

module.exports = router;