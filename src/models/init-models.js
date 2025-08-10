var DataTypes = require("sequelize").DataTypes;
var _entidad = require("./entidad");
var _miembro = require("./miembro");
var _rol = require("./rol");
var _usuario = require("./usuario");

function initModels(sequelize) {
  var entidad = _entidad(sequelize, DataTypes);
  var miembro = _miembro(sequelize, DataTypes);
  var rol = _rol(sequelize, DataTypes);
  var usuario = _usuario(sequelize, DataTypes);

  miembro.belongsTo(entidad, { as: "entidad", foreignKey: "entidadId"});
  entidad.hasMany(miembro, { as: "miembros", foreignKey: "entidadId"});
  usuario.belongsTo(rol, { as: "rol", foreignKey: "rolId"});
  rol.hasMany(usuario, { as: "usuarios", foreignKey: "rolId"});
  entidad.belongsTo(usuario, { as: "usuario", foreignKey: "usuarioId"});
  usuario.hasMany(entidad, { as: "entidads", foreignKey: "usuarioId"});

  return {
    entidad,
    miembro,
    rol,
    usuario,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
