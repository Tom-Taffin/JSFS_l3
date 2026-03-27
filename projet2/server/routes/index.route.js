var express = require('express');
var router = express.Router();

const authMiddleware = require('../middlewares/authentication.middleware');
const indexController = require('../controllers/index.controller');

router.get('/', authMiddleware.validToken, indexController.sellApp);
module.exports = router;
