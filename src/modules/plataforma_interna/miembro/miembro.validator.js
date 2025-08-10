const { body } = require('express-validator');

exports.createMiembroValidator = [
  body('nombre')
    .notEmpty().withMessage('El nombre es obligatorio')
    .isLength({ max: 100 }).withMessage('El nombre no puede superar 100 caracteres'),

  body('apellido')
    .notEmpty().withMessage('El apellido es obligatorio')
    .isLength({ max: 100 }).withMessage('El apellido no puede superar 100 caracteres'),

  body('rut')
    .notEmpty().withMessage('El RUT es obligatorio')
    .isLength({ max: 20 }).withMessage('El RUT no puede superar 20 caracteres'),

  body('celular')
    .optional({ checkFalsy: true })
    .isLength({ max: 15 }).withMessage('El celular no puede superar 15 caracteres'),

  body('celular_emergencia')
    .optional({ checkFalsy: true })
    .isLength({ max: 15 }).withMessage('El celular de emergencia no puede superar 15 caracteres'),

  body('email')
    .notEmpty().withMessage('El correo es obligatorio')
    .isEmail().withMessage('Debe ser un correo válido')
    .isLength({ max: 100 }).withMessage('El correo no puede superar 100 caracteres'),

  body('fecha_nacimiento')
    .optional({ checkFalsy: true })
    .isDate().withMessage('La fecha de nacimiento debe ser una fecha válida'),

  body('estado_civil')
    .optional({ checkFalsy: true })
    .isInt().withMessage('El estado civil debe ser un número entero'),

  body('cargas')
    .optional({ checkFalsy: true })
    .isInt({ min: 0 }).withMessage('Las cargas deben ser un número entero mayor o igual a 0'),

  body('numero_cargas')
    .optional({ checkFalsy: true })
    .isInt({ min: 0 }).withMessage('El número de cargas debe ser un número entero mayor o igual a 0'),

  body('estado')
    .notEmpty().withMessage('El estado es obligatorio')
    .isIn([0, 1, 2]).withMessage('El estado debe ser 0, 1 o 2'),

  body('tipo')
    .notEmpty().withMessage('El estado es obligatorio')
    .isIn([0, 1, 2, 3, 4]).withMessage('El estado debe ser 0, 1, 2, 3 o 4'),

  body('password')
    .notEmpty().withMessage('La contraseña es obligatoria')
    .isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),

  body('sexo')
    .notEmpty().withMessage('El estado es obligatorio')
    .isIn([0, 1]).withMessage('El sexo debe ser 0 o 1'),

  body('entidadId')
    .optional({ checkFalsy: true })
    .isInt().withMessage('El ID de la entidad debe ser un número entero')
];

exports.updateMiembroValidator = [
  body('nombre')
    .optional({ checkFalsy: true })
    .isLength({ max: 100 }).withMessage('El nombre no puede superar 100 caracteres'),

  body('apellido')
    .optional({ checkFalsy: true })
    .isLength({ max: 100 }).withMessage('El apellido no puede superar 100 caracteres'),

  body('rut')
    .optional({ checkFalsy: true })
    .isLength({ max: 20 }).withMessage('El RUT no puede superar 20 caracteres'),

  body('celular')
    .optional({ checkFalsy: true })
    .isLength({ max: 15 }).withMessage('El celular no puede superar 15 caracteres'),

  body('celular_emergencia')
    .optional({ checkFalsy: true })
    .isLength({ max: 15 }).withMessage('El celular de emergencia no puede superar 15 caracteres'),

  body('email')
    .optional({ checkFalsy: true })
    .isEmail().withMessage('Debe ser un correo válido')
    .isLength({ max: 100 }).withMessage('El correo no puede superar 100 caracteres'),

  body('fecha_nacimiento')
    .optional({ checkFalsy: true })
    .isDate().withMessage('La fecha de nacimiento debe ser una fecha válida'),

  body('estado_civil')
    .optional({ checkFalsy: true })
    .isInt().withMessage('El estado civil debe ser un número entero'),

  body('cargas')
    .optional({ checkFalsy: true })
    .isInt({ min: 0 }).withMessage('Las cargas deben ser un número entero mayor o igual a 0'),

  body('numero_cargas')
    .optional({ checkFalsy: true })
    .isInt({ min: 0 }).withMessage('El número de cargas debe ser un número entero mayor o igual a 0'),

  body('estado')
    .optional({ checkFalsy: true })
    .isIn([0, 1, 2]).withMessage('El estado debe ser 0, 1 o 2'),

  body('tipo')
    .optional({ checkFalsy: true })
    .isIn([0, 1, 2, 3, 4]).withMessage('El estado debe ser 0, 1, 2, 3 o 4'),

  body('password')
    .optional({ checkFalsy: true })
    .isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),

  body('sexo')
    .optional({ checkFalsy: true })
    .isIn([0, 1]).withMessage('El sexo debe ser 0 o 1'),

  body('entidadId')
    .optional({ checkFalsy: true })
    .isInt().withMessage('El ID de la entidad debe ser un número entero')
];