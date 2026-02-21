var express = require('express');
var router = express.Router();

const jsonController = require('../controllers/json.controller');

/* GET home page. */
router.get('/', jsonController.home );
router.get('/random', jsonController.random );

module.exports = router;