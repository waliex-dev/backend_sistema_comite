const db = require('../../../models');
const bcrypt = require('bcryptjs');
const Miembro = db.miembro;
const Rol = db.rol;


exports.createMiembro = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return await Miembro.create({ ...data, password: hashedPassword });
};

//Obtener por Entidad
exports.getAllMiembros = async (entidadId) => {
  return await Miembro.findAll({ 
    attributes: { exclude: ['password'] },
    where:{entidadId}
});
};

exports.getMiembroById = async (id) => {
  return await Miembro.findByPk(id, { attributes: { exclude: ['password'] } });
};

exports.updateMiembro = async (id, data) => {
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }
  await Miembro.update(data, { where: { id } });
  return await Miembro.findByPk(id, { attributes: { exclude: ['password'] } });
};

exports.deleteMiembro = async (id) => {
  return await Miembro.destroy({ where: { id } });
};

//Obtener por Entidad
exports.getUserPaginados = async (entidadId, page = 1, limit = 10) => {
  const offset = (page - 1) * limit;

  const { rows, count } = await Miembro.findAndCountAll({
    offset,
    limit,
    where: { entidadId },
    order: [['id', 'ASC']]
  });

  return {
    total: count,
    page,
    totalPages: Math.ceil(count / limit),
    data: rows
  };
};