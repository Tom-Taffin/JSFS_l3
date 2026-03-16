var express = require('express');
var router = express.Router();

const authMiddleware = require('../middlewares/authentication.middleware');
const indexController = require('../controllers/index.controller');

router.get('/', indexController.home);
router.get('/user', authMiddleware.validToken, indexController.user);
module.exports = router;
