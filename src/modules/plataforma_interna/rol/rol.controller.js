const rolService = require('./rol.service');

exports.create = async (req, res) => {
  const rol = await rolService.createRol(req.body);
  res.status(201).json(rol);
};

exports.findAll = async (req, res) => {
  console.log("entro")
  const rol = await rolService.getAllRoles();
  res.json(rol);
};

exports.findOne = async (req, res) => {
  const rol = await rolService.getRolById(req.params.id);
  if (!rol) return res.status(404).json({ message: 'Rol no encontrado' });
  res.json(rol);
};

exports.update = async (req, res) => {
  const rol = await rolService.updateRol(req.params.id, req.body);
  res.json(rol);
};

exports.remove = async (req, res) => {
  const rol = await rolService.getRolById(req.params.id);
  if (!rol) return res.status(404).json({ message: 'Rol no encontrado' });
  await rolService.deleteRol(req.params.id);
  res.status(204).send();
};