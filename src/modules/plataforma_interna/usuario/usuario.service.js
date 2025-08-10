const db = require('../../../models');
const bcrypt = require('bcryptjs');
const Usuario = db.usuario;
const Rol = db.rol;




exports.createUser = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return await Usuario.create({ ...data, password: hashedPassword });
};

exports.getAllUsers = async () => {
  return await Usuario.findAll({ attributes: { exclude: ['password'] } });
};

exports.getUserById = async (id) => {
  return await Usuario.findByPk(id, { attributes: { exclude: ['password'] } });
};

exports.updateUser = async (id, data) => {
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }
  await Usuario.update(data, { where: { id } });
  return await Usuario.findByPk(id, { attributes: { exclude: ['password'] } });
};

exports.deleteUser = async (id) => {
  return await Usuario.destroy({ where: { id } });
};

exports.getUserPaginados = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;

  const { rows, count } = await Usuario.findAndCountAll({
    offset,
    limit,
    //include:[{ model: initModels.Rol, as: 'rol' }],
    include: [{
      model: Rol, // Asegúrate de que la relación esté definida en tus modelos
      as:'rol',      
      attributes: ['nombre'], // Sólo lo necesario
      
    }],
    order: [['id', 'ASC']]
  });

  return {
    total: count,
    page,
    totalPages: Math.ceil(count / limit),
    data: rows
  };
};