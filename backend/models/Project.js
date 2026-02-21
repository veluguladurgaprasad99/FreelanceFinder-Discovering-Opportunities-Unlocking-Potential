const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  budget: Number,
  skills: [String],
  status: { type: String, default: "Open" }
});

module.exports = mongoose.model("Project", ProjectSchema);