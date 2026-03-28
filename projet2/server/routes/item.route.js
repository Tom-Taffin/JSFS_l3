const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authentication.middleware');
const itemController = require('../controllers/item.controller');

router.get('/', authMiddleware.validToken, itemController.getUserItems);
router.get('/others', authMiddleware.validToken, itemController.getOthersItems);
router.post('/', authMiddleware.validToken, itemController.createItem);
router.delete('/:itemId', authMiddleware.validToken, itemController.deleteItem);
router.put('/buy/:itemId', authMiddleware.validToken, itemController.buyItem);
router.put('/:itemId', authMiddleware.validToken, itemController.updateItemPrice)

module.exports = router;