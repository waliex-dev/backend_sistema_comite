const express = require('express');
const controller = require('./entidad.controller');
const { createEntidadValidator, updateEntidadValidator  } = require('./entidad.validator');
const validate = require('../../../core/middlewares/validate.middleware');
const {verifyToken} = require('../../../core/middlewares/login.middleware');

const router = express.Router();

router.get('/paginados', verifyToken, controller.findAllPaginados);
router.get('/', verifyToken, controller.findAll);
router.get('/:id', verifyToken, controller.findOne);
router.post('/', verifyToken, createEntidadValidator, validate, controller.create);
router.put('/:id', verifyToken, updateEntidadValidator, validate, controller.update);
router.delete('/:id', verifyToken, controller.remove);
module.exports = router;