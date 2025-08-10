const express = require('express');
const controller = require('./rol.controller');
const { createRolValidator, updateRolValidator  } = require('./rol.validator');
const validate = require('../../../core/middlewares/validate.middleware');

const router = express.Router();

router.get('/', controller.findAll);
router.get('/:id', controller.findOne);
router.post('/', createRolValidator, validate, controller.create);
router.put('/:id', updateRolValidator, validate, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;