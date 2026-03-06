var express = require('express');
var router = express.Router();

const jsonController = require('../controllers/json.controller');

router.get('/', jsonController.home );
router.get('/random', jsonController.random );

module.exports = router;