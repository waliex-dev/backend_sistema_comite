const miembroService = require('./miembro.service');
const jwt = require('jsonwebtoken');
const SECRET_LINK = process.env.LINK_SECRET || 'supersecreto';

exports.create = async (req, res) => {
  try {
    const miembro = await miembroService.createMiembro(req.body);
    res.status(201).json(miembro);
  } catch (error) {
    console.error('Error al crear el miembro:', error); // <-- Mostrar en consola
    res.status(500).json({
      message: 'Ocurrió un error al crear el miembro',
      error: error.message || error
    });
  }
};

exports.findAllByEntidad = async (req, res) => {
  console.log("entro")
  const miembro = await miembroService.getAllMiembros(req.params.entidad_id);
  res.json(miembro);
};

exports.findOne = async (req, res) => {
  const miembro = await miembroService.getMiembroById(req.params.id);
  if (!miembro) return res.status(404).json({ message: 'miembro no encontrado' });
  res.json(miembro);
};

exports.update = async (req, res) => {
  const miembro = await miembroService.updateMiembro(req.params.id, req.body);
  res.json(miembro);
};

exports.remove = async (req, res) => {
  await miembroService.deleteUser(req.params.id);
  res.status(204).send();
};

// exports.findAllPaginados = async (req, res) => {
//   console.log("entro paginado")
//   const entidadId = parseInt(req.params.entidad_id)
//   console.log(entidadId)
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 10;

//     const resultado = await miembroService.getMiembroPaginados(entidadId,page, limit);
//     res.json(resultado);
//   } catch (error) {
//     console.error('Error al obtener miembros paginados:', error);
//     res.status(500).json({ message: 'Error interno del servidor' });
//   }
// };
exports.findAllPaginados = async (req, res) => {
  try {
    const entidadId = parseInt(req.params.entidad_id);
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';

    const resultado = await miembroService.getMiembroPaginados(entidadId, page, limit, search);
    res.json(resultado);
  } catch (error) {
    console.error('Error al obtener miembros paginados:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

//Generar enlace de invitación que caduque en 4 días para registrar miembro 

exports.generarEnlaceRegistro = async (req, res) => {
  try {
    const entidadId = req.params.entidad_id;

    console.log(entidadId)
    if (!entidadId) {
      return res.status(400).json({ message: 'Entidad ID requerido' });
    }

    // Token válido por 4 días
    const token = jwt.sign({ entidadId }, SECRET_LINK, { expiresIn: '4d' });

    //para generar link con el token (evaluar)
    //const link = `${process.env.FRONTEND_URL}/registro-miembro/${token}`;
    console.log(token);
    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al generar enlace' });
  }
};

//Para registrar miembro desde el enlace de invitación

exports.crearMiembroDesdeToken = async (req, res) => {
  try {
    const token = req.params.token;

    // Decodificar token
    const decoded = jwt.verify(token, SECRET_LINK);
    const entidadId = decoded.entidadId;

    // Tomar solo campos que vayas a permitir
    const {
      nombre,
      apellido,
      rut,
      celular,
      celular_emergencia,
      email,
      fecha_nacimiento,
      estado_civil,
      cargas,
      numero_cargas,
      estado,
      tipo,
      password,
      sexo
    } = req.body;

    // Crear miembro en base a datos + entidadId del token
    const nuevoMiembro = await miembroService.createMiembro({
      nombre,
      apellido,
      rut,
      celular,
      celular_emergencia,
      email,
      fecha_nacimiento,
      estado_civil,
      cargas,
      numero_cargas,
      estado,
      tipo,
      password,
      sexo,
      entidadId
    });

    res.json(nuevoMiembro);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Token inválido o expirado' });
  }
};

//validar token

exports.validarTokenRegistro = (req, res) => {
  try {
    const token = req.params.token;
    const decoded = jwt.verify(token, SECRET_LINK);
    const entidadId = decoded.entidadId;

    // Devuelve info para frontend
    console.log(entidadId)
    res.json({ entidadId });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Token inválido o expirado' });
  }
};