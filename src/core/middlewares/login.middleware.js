const jwt = require('jsonwebtoken');

exports.verifyToken = (req, res, next) => {
  const authHeader = (req.headers.authorization || '').trim();

  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token no proporcionado o formato inválido' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // { id, nombre, apellido, tipoCuenta, ... }
    
    // 🔹 Si quieres validar que solo entren usuarios de cierto tipo:
    // if (decoded.tipoCuenta !== 'usuario') {
    //   return res.status(403).json({ message: 'Acceso no autorizado para esta plataforma' });
    // }

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expirado' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Token inválido' });
    }
    return res.status(401).json({ message: 'Error en la autenticación del token' });
  }
};