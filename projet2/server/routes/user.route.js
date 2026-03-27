var express = require('express');
var router = express.Router();

const authMiddleware = require('../middlewares/authentication.middleware');
const userController = require('../controllers/user.controller');

router.get('/', authMiddleware.validToken, userController.userInfo);

module.exports = router;