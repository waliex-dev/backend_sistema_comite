//const { validationResult } = require('express-validator');
const authService = require('./login.service');

exports.login = async (req, res) => {
//   const errores = validationResult(req);
//   if (!errores.isEmpty()) {
//     return res.status(400).json({ errores: errores.array() });
//   }

  const { email, password } = req.body;

  try {
    const resultado = await authService.login(email, password);
    res.json(resultado);
  } catch (error) {
    console.error('Error en login:', error);
    res.status(401).json({
        mensaje: 'Credenciales inválidas',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};


