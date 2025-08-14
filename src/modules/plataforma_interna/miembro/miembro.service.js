const db = require('../../../models');
const bcrypt = require('bcryptjs');
const Miembro = db.miembro;
const Rol = db.rol;
const { Op } = require('sequelize');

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
exports.getMiembroPaginados = async (entidadId, page = 1, limit = 10, search = '') => {
  const offset = (page - 1) * limit;

  // Construir el filtro base
  let where = { entidadId };

  // Agregar filtro de búsqueda si viene search
  if (search && search.trim() !== '') {
    where = {
      entidadId,
      [Op.or]: [
        { nombre: { [Op.like]: `%${search}%` } },
        { apellido: { [Op.like]: `%${search}%` } },
        { rut: { [Op.like]: `%${search}%` } }
        // Puedes agregar más campos para buscar aquí
      ]
    };
  }

  const { rows, count } = await Miembro.findAndCountAll({
    offset,
    limit,
    where,
    order: [['id', 'ASC']]
  });

  return {
    total: count,
    page,
    totalPages: Math.ceil(count / limit),
    data: rows
  };
};