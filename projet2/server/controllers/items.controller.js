const Items = require('../models/items.model').model;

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
}

const buyItem = async (req, res) => {
}

const getLastPurchase = async (req, res) => {
}

module.exports.getUserItems = getUserItems;
module.exports.getOthersItems = getOthersItems;
module.exports.createItem = createItem;
module.exports.deleteItem = deleteItem;
module.exports.buyItem = buyItem;
module.exports.getLastPurchase = getLastPurchase;