const express = require('express');
const router = express.Router();
const userController = require('../routes/user.controller');

router.get('/', userController.getAllUsers);

module.exports = router;