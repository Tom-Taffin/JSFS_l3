const express = require('express');
const router = express.Router();

// import controller for index
const itemsController = require('../controllers/items.controller');

router.get('/', itemsController.getUserItems);
router.get('/others', itemsController.getOthersItems);
router.post('/', itemsController.createItem);
router.delete('/:itemId', itemsController.deleteItem);
router.put('/buy/:itemId', itemsController.buyItem);
router.get('/lastPurchase', itemsController.getLastPurchase);

module.exports = router;