const mongoose = require("mongoose");
const TaskSchema = new mongoose.Schema({
  userId: String,
  title: String,
  description: String,
  priority: Number,
  deadline: Date,
  completed: Boolean,
  createdAt: Date
});
module.exports = mongoose.model("Task", TaskSchema);
