const entidadService = require('./entidad.service');


exports.create = async (req, res) => {
  try {
    const entidad = await entidadService.createEntidad(req.body);
    res.status(201).json(entidad);
  } catch (error) {
    console.error('Error al crear la entidad:', error); // <-- Mostrar en consola
    res.status(500).json({
      message: 'Ocurrió un error al crear la entidad',
      error: error.message || error
    });
  }
};

exports.findAll = async (req, res) => {
  console.log("entro")
  const entidad = await entidadService.getAllEntidad();
  res.json(entidad);
};

exports.findOne = async (req, res) => {
  const entidad = await entidadService.getEntidadrById(req.params.id);
  if (!entidad) return res.status(404).json({ message: 'Entidad no encontrado' });
  res.json(entidad);
};

exports.update = async (req, res) => {
  const entidad = await entidadService.updateEntidad(req.params.id, req.body);
  res.json(entidad);
};

exports.remove = async (req, res) => {
  await entidadService.deleteEntidad(req.params.id);
  res.status(204).send();
};

exports.findAllPaginados = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const resultado = await entidadService.getEntidadPaginados(page, limit);
    res.json(resultado);
  } catch (error) {
    console.error('Error al obtener entidad paginados:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};