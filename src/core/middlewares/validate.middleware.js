const { validationResult } = require('express-validator');

module.exports = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(err => ({
      campo: err.param,
      mensaje: err.msg
    }));

    return res.status(400).json({ errores: formattedErrors });
  }

  next();
};