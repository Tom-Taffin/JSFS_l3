const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authentication.middleware');
const itemsController = require('../controllers/items.controller');

router.get('/', authMiddleware.validToken, itemsController.getUserItems);
router.get('/others', authMiddleware.validToken, itemsController.getOthersItems);
router.post('/', authMiddleware.validToken, itemsController.createItem);
router.delete('/:itemId', authMiddleware.validToken, itemsController.deleteItem);
router.put('/buy/:itemId', authMiddleware.validToken, itemsController.buyItem);

module.exports = router;