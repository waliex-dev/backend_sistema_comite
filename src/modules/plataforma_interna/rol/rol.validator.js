const { body } = require('express-validator');

exports.createRolValidator = [
  body('nombre').isLength({ min: 3}).isLength({ max: 60}).notEmpty().withMessage('Nombre requerido'),
  body('descripcion').isLength({ min: 3}).isLength({ max: 60}).notEmpty().withMessage('Descripcion requerido'),
];

exports.updateRolValidator = [
  body('nombre').optional().notEmpty(),
  body('descripcion').optional().notEmpty()
];