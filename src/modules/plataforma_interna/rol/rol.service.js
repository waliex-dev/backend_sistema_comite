const db = require('../../../models');
const Rol = db.rol;

exports.createRol = async (data) => {
  return await Rol.create({ ...data});
};

exports.getAllRoles = async () => {
  return await Rol.findAll();
};

exports.getRolById = async (id) => {
  return await Rol.findByPk(id);
};

exports.updateRol = async (id, data) => {
  await Rol.update(data, { where: { id } });
  return await Rol.findByPk(id);
};

exports.deleteRol = async (id) => {
  return await Rol.destroy({ where: { id } });
};