const { body } = require('express-validator');

exports.createUsuarioValidator = [
  body('nombre').notEmpty().withMessage('Nombre requerido'),
  body('apellido').notEmpty().withMessage('Apellido requerido'),
  body('email').isEmail().withMessage('Email inválido'),
  body('password').isLength({ min: 6}).withMessage('Mínimo 6 caracteres en contraseña'),
  body('estado').exists().isInt({min:0, max:1}).withMessage('Estado requerido')
];

exports.updateUsuarioValidator = [
  body('nombre').optional().notEmpty(),
  body('apellido').optional().notEmpty(),
  body('email').optional().isEmail(),
  body('password').optional().isLength({ min: 6 }),
  body('estado').exists().isInt({min:0, max:1})
];