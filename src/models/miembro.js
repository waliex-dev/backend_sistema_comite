const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('miembro', {
    id: {
      autoIncrement: true,
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    apellido: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    rut: {
      type: DataTypes.STRING(20),
      allowNull: false
    },
    celular: {
      type: DataTypes.STRING(15),
      allowNull: false
    },
    celular_emergencia: {
      type: DataTypes.STRING(15),
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    fecha_nacimiento: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    estado_civil: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "0:soltero; 1:casado; 2:viudo; 3:divorciado"
    },
    cargas: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "0:no; 1: si"
    },
    numero_cargas: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    estado: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "0: inactivo; 1: activo; 2: requiere atencion"
    },
    tipo: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "0: miembro\n1: presidente\n2: secretario\n3: tesorero\n4: director\n"
    },
    password: {
      type: DataTypes.STRING(300),
      allowNull: true
    },
    sexo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      comment: "0: Femenino\n1: Masculino"
    },
    entidadId: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: 'entidad',
        key: 'id'
      }
    }
  }, {
    sequelize,
    tableName: 'miembro',
    timestamps: true,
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
        name: "fk_miembro_entidad_idx",
        using: "BTREE",
        fields: [
          { name: "entidadId" },
        ]
      },
    ]
  });
};
