const Users = require('../models/users.model').model;
const path = require('path');

const home =
  (req, res) => res.sendFile(path.join(__dirname,'../public/html/index.html'));

const user = async (req, res) => {
  const user = await Users.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'Introuvable' });
  res.status(200).json({ name: user.name, money: user.money });
}
module.exports.home = home;
module.exports.user = user;