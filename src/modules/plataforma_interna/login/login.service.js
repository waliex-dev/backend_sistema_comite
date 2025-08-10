const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../../../models');
const  Usuario = db.usuario

exports.login = async (email, password) => {
  // Buscar usuario por email
  const usuario = await Usuario.findOne({ where: { email, estado: 1 } });

  if (!usuario) {
    throw new Error('Credenciales inválidas'); // No reveles si el email existe o no
  }

  // Comparar contraseñas
  const passwordValida = await bcrypt.compare(password, usuario.password);
  if (!passwordValida) {
    throw new Error('Credenciales inválidas');
  }

  // Generar token JWT
  const payload = {
    id: usuario.id,
    nombre: usuario.nombre,
    apellido: usuario.apellido,
    rolId: usuario.rolId
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '4h'
  });

  return {
    message: 'Login exitoso',
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      tipoCuenta: 'usuario',
      rolId: usuario.rolId
    },
    token
  };
};