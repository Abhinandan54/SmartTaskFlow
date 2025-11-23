const User = require("../models/User");
exports.register = async (req, res) => {
  const newUser = await User.create(req.body);
  res.send(newUser);
};
exports.login = async (req, res) => {
  const user = await User.findOne(req.body);
  user ? res.send(user) : res.status(404).send("User not found");
};
