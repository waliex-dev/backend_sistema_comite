const { body } = require('express-validator');

exports.createEntidadValidator = [
  body('nombre').notEmpty().withMessage('Nombre requerido'),
  body('descripcion').notEmpty().withMessage('descripcion requerido'),
  body('tipo').exists().isInt({min:0, max:1}).withMessage('Estado requerido'),
  body('estado').exists().isInt({min:0, max:1}).withMessage('Estado requerido'),
  body('fecha_conformacion').isLength({ min: 2}).withMessage('Mínimo 2 caracteres en contraseña')

];

exports.updateEntidadValidator = [
  body('nombre').optional().notEmpty(),
  body('apellido').optional().notEmpty(),
  body('tipo').exists().isInt({min:0, max:1}),
  body('estado').exists().isInt({min:0, max:1}),
  body('fecha_conformacion').optional().isLength({ min: 2 })  
];