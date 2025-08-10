const miembroService = require('./miembro.service');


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

exports.findAllPaginados = async (req, res) => {
  console.log("entro paginado")
  const entidadId = parseInt(req.params.entidad_id)
  console.log(entidadId)
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const resultado = await miembroService.getUserPaginados(entidadId,page, limit);
    res.json(resultado);
  } catch (error) {
    console.error('Error al obtener miembros paginados:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};