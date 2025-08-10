const express = require('express');
const controller = require('./usuario.controller');
const { createUsuarioValidator, updateUsuarioValidator  } = require('./usuario.validator');
const validate = require('../../../core/middlewares/validate.middleware');
const {verifyToken} = require('../../../core/middlewares/login.middleware');

const router = express.Router();

router.get('/paginados', verifyToken, controller.findAllPaginados);
router.get('/', verifyToken, controller.findAll);
router.get('/:id', verifyToken, controller.findOne);
router.post('/', verifyToken, createUsuarioValidator, validate, controller.create);
router.put('/:id', verifyToken, updateUsuarioValidator, validate, controller.update);
router.delete('/:id', verifyToken, controller.remove);
module.exports = router;