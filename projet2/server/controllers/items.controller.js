const Items = require('../models/items.model').model;
const Users = require('../models/users.model').model

const getUserItems = async (req, res) => {
  const userItems = await Items.find({sellerId : req.userId});
  res.status(200).json(userItems);
}

const getOthersItems = async (req, res) => {
  const othersItems = await Items.find({sellerId: {$ne: req.userId}});
  res.status(200).json(othersItems);
}

const createItem = async (req, res) => {
  const newItemData = { ...req.body };
  newItemData.sellerId = req.userId;
  try {
    const createdItem = await Items.create(newItemData);
    res.status(200).json(createdItem);
  }
  catch (error) {
    res.status(400).json(error);
  }
}

const deleteItem = async (req, res) => {
  try {
    const item = await Items.findById(req.params.itemId);
    if (item.sellerId.toString() !== req.userId){
      return res.status(403).json({ message: 'can\'t delete other item' });
    }
    await Items.findByIdAndDelete(req.params.itemId);
    res.status(200).end(null);
  }
  catch (error) {
    res.status(400).json(error);
  }
}

const buyItem = async (req, res) => {
  try{
    const buyer = await Users.findById(req.userId);
    const item = await Items.findById(req.params.itemId);
    if(buyer.money < item.price){
      return res.status(400).json({ message : 'not enough money.' });
    }
    await Users.findByIdAndUpdate(item.sellerId, { $inc: { money: item.price } });
    await Users.findByIdAndUpdate(req.userId, { $inc: { money: -item.price } });
    await Items.findByIdAndDelete(item.id);
    res.status(200).json(item);
  }
  catch (error) {
    res.status(400).json(error);
  }
}

module.exports.getUserItems = getUserItems;
module.exports.getOthersItems = getOthersItems;
module.exports.createItem = createItem;
module.exports.deleteItem = deleteItem;
module.exports.buyItem = buyItem;