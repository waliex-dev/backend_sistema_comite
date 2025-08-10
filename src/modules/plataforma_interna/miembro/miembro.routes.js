const express = require('express');
const controller = require('./miembro.controller');
const { createMiembroValidator, updateMiembroValidator  } = require('./miembro.validator');
const validate = require('../../../core/middlewares/validate.middleware');
const {verifyToken} = require('../../../core/middlewares/login.middleware');

const router = express.Router();

router.get('/paginados/:entidad_id', verifyToken, controller.findAllPaginados);
router.get('/entidad/:entidad_id', verifyToken, controller.findAllByEntidad);
router.get('/:id', verifyToken, controller.findOne);
router.post('/', verifyToken, createMiembroValidator, validate, controller.create);
router.put('/:id', verifyToken, updateMiembroValidator, validate, controller.update);
router.delete('/:id', verifyToken, controller.remove);
module.exports = router;