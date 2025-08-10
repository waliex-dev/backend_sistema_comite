const express = require('express');
const controller = require('./login.controller');
const { loginValidator } = require('./login.validator');
const validate = require('../../../core/middlewares/validate.middleware');

const router = express.Router();

router.post('/', loginValidator, validate, controller.login);

module.exports = router;