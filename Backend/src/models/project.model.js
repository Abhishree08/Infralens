const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  
  name: {
    type: String,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },

  status: {
    type: String,
    enum: ["Ongoing", "Completed"],
    default: "Ongoing",
  },

  budget: {
    type: Number,
    required: true,
  },

  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0,
  },

  politician: {
    type: String,
    required: true,
  },

  city: {
  type: String,
  required: true,
},

  startDate: {
    type: Date,
    required: true,
  },

  endDate: {
    type: Date,
  },
    image: {
    type: String, // URL store hoga
  },

  // 👇 kis admin ne add kiya (important future ke liye)
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },

}, { timestamps: true });


const projectModel = mongoose.model("project", projectSchema);

module.exports = projectModel;





