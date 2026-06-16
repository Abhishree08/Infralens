const Rating = require("../models/rating.model");
const Project = require("../models/project.model");
const mongoose = require("mongoose");


// 🟢 ADD RATING (USER)
const addRating = async (req, res) => {
  try {
    const { projectId, rating, feedback } = req.body;

    // 🔥 check project
    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // 🔥 sirf completed project pe rating
    if (project.status !== "completed") {
      return res.status(400).json({
        message: "You can rate only completed projects",
      });
    }

    // 🔥 check already rated
    const existing = await Rating.findOne({
      projectId,
      userId: req.user._id,
    });

    if (existing) {
      return res.status(400).json({
        message: "You already rated this project",
      });
    }

    const newRating = await Rating.create({
      projectId,
      userId: req.user._id,
      rating,
      feedback,
    });

    res.status(201).json({
      message: "Rating added",
      data: newRating,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// 🟡 GET AVG RATING (SINGLE PROJECT)
const getProjectRating = async (req, res) => {
  try {
    const { projectId } = req.params;

    const data = await Rating.aggregate([
      {
        $match: {
          projectId: new mongoose.Types.ObjectId(projectId),
        },
      },
      {
        $group: {
          _id: "$projectId",
          avgRating: { $avg: "$rating" },
          totalRatings: { $sum: 1 },
        },
      },
    ]);

    if (data.length === 0) {
      return res.json({
        avgRating: 0,
        totalRatings: 0,
      });
    }

    res.json({
      avgRating: Math.round(data[0].avgRating * 10) / 10,
      totalRatings: data[0].totalRatings,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// 🔵 GET ALL PROJECT AVG (ADMIN DASHBOARD)
const getAllProjectRatings = async (req, res) => {
  try {
    const data = await Rating.aggregate([
      {
        $group: {
          _id: "$projectId",
          avgRating: { $avg: "$rating" },
          totalRatings: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "projects",
          localField: "_id",
          foreignField: "_id",
          as: "project",
        },
      },
      { $unwind: "$project" },
      {
        $project: {
          _id: 0,
          projectId: "$_id",
          projectName: "$project.name",
          avgRating: { $round: ["$avgRating", 1] },
          totalRatings: 1,
        },
      },
    ]);

    res.json(data);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// 🔴 DELETE RATING (ADMIN)
const deleteRating = async (req, res) => {
  try {
    await Rating.findByIdAndDelete(req.params.id);

    if (!rating) {
  return res.status(404).json({
    message: "Rating not found",
  });
}

    res.json({
      message: "Rating deleted",
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports = {
  addRating,
  getProjectRating,
  getAllProjectRatings,
  deleteRating,
};