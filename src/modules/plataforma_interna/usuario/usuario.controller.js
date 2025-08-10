const usuarioService = require('./usuario.service');


exports.create = async (req, res) => {
  try {
    const usuario = await usuarioService.createUser(req.body);
    res.status(201).json(usuario);
  } catch (error) {
    console.error('Error al crear el usuario:', error); // <-- Mostrar en consola
    res.status(500).json({
      message: 'Ocurrió un error al crear el usuario',
      error: error.message || error
    });
  }
};

exports.findAll = async (req, res) => {
  console.log("entro")
  const usuario = await usuarioService.getAllUsers();
  res.json(usuario);
};

exports.findOne = async (req, res) => {
  const usuario = await usuarioService.getUserById(req.params.id);
  if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
  res.json(usuario);
};

exports.update = async (req, res) => {
  const usuario = await usuarioService.updateUser(req.params.id, req.body);
  res.json(usuario);
};

exports.remove = async (req, res) => {
  await usuarioService.deleteUser(req.params.id);
  res.status(204).send();
};

exports.findAllPaginados = async (req, res) => {
  console.log("entro paginado")
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const resultado = await usuarioService.getUserPaginados(page, limit);
    res.json(resultado);
  } catch (error) {
    console.error('Error al obtener usuarios paginados:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};