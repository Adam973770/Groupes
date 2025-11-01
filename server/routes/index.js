var express = require('express');
var router = express.Router();

const indexController = require('../controllers/index.controllers');

router.get('/', indexController.home);

module.exports = router;
