const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../../../models');
const Miembro = db.miembro

exports.login = async (email, password) => {
  // Buscar usuario por email
  const miembro = await Miembro.findOne({ where: { email, estado: 1 } });

  if (!miembro) {
    throw new Error('Credenciales inválidas'); // No reveles si el email existe o no
  }

  // Comparar contraseñas
  const passwordValida = await bcrypt.compare(password, miembro.password);
  if (!passwordValida) {
    throw new Error('Credenciales inválidas');
  }

  // Generar token JWT
  const payload = {
    id: miembro.id,
    nombre: miembro.nombre,
    apellido: miembro.apellido,
    tipo: miembro.tipo
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '4h'
  });

  return {
    message: 'Login exitoso',
    miembro: {
      id: miembro.id,
      nombre: miembro.nombre,
      apellido: miembro.apellido,
      email: miembro.email,
      tipoCuenta: 'miembro',
      tipo: miembro.tipo
    },
    token
  };
};