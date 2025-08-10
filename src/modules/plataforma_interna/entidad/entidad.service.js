const db = require('../../../models');
const Entidad = db.entidad;


exports.createEntidad = async (data) => {
  return await Entidad.create({ ...data });
};

exports.getAllEntidad = async () => {
  return await Entidad.findAll();
};

exports.getEntidadrById = async (id) => {
  return await Entidad.findByPk(id);
};

exports.updateEntidad = async (id, data) => {
  await Entidad.update(data, { where: { id } });
  return await Entidad.findByPk(id);
};

exports.deleteEntidad = async (id) => {
  return await Entidad.destroy({ where: { id } });
};

exports.getEntidadPaginados = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;

  const { rows, count } = await Entidad.findAndCountAll({
    offset,
    limit,

    order: [['id', 'ASC']]
  });

  return {
    total: count,
    page,
    totalPages: Math.ceil(count / limit),
    data: rows
  };
};