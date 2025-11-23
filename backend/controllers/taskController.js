const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  const task = await Task.create({ ...req.body, createdAt: new Date() });
  res.send(task);
};

exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ userId: req.params.id });
  res.send(tasks);
};

exports.aiSuggest = async (req, res) => {
  const tasks = await Task.find({ userId: req.params.id });
  const pending = tasks.filter(t => !t.completed);
  let suggestion = "You're doing well!";
  const high = pending.filter(t => t.priority === 1);
  if (high.length > 0) suggestion = `Complete "${high[0].title}" first.`;
  res.send({ suggestion });
};
