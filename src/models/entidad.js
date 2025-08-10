const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('entidad', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.STRING(500),
      allowNull: false
    },
    tipo: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "0:comite vivienda"
    },
    estado: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "0:cancelado; 1: activo; 2: Concolidado"
    },
    fecha_conformacion: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    usuarioId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: 'usuario',
        key: 'id'
      }
    }
  }, {
    sequelize,
    tableName: 'entidad',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "fk_entidad_usuario1_idx",
        using: "BTREE",
        fields: [
          { name: "usuarioId" },
        ]
      },
    ]
  });
};
