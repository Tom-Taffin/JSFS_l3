const Users = require('../models/users.model').model;

const userInfo = async (req, res) => {
  const user = await Users.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'Introuvable' });
  res.status(200).json({ name: user.name, money: user.money });
}

module.exports.userInfo = userInfo;