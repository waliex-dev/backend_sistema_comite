const { Sequelize } = require('sequelize');
//const dbConfig = require('../config/db.config');

//const { Sequelize } = require('sequelize');
const dbConfig = require('../config/db.config');
const initModels = require('./init-models'); // generado por sequelize-auto

const sequelize = new Sequelize(
  dbConfig.DB,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    dialect: dbConfig.DIALECT,
    pool: dbConfig.pool,
    logging: false, // desactiva logs de SQL
    port: dbConfig.PORT
  }
);

const models = initModels(sequelize);
module.exports = {
  sequelize,
  Sequelize,
  ...models // contiene: Usuario, Rol, Cliente, etc.
};

// Importar modelos
// const db = {};
// db.Sequelize = Sequelize;
// db.sequelize = sequelize;

// // Ejemplo de modelo
// db.Usuario = require('../models/usuario')(sequelize, Sequelize.DataTypes);
// db.Rol = require('../models/rol')(sequelize, Sequelize.DataTypes);
// db.Cliente = require('../models/cliente')(sequelize, Sequelize.DataTypes);
// db.DatosComputador = require('../models/datos_computador')(sequelize, Sequelize.DataTypes);
// db.InicioServicio = require('../models/inicio_servicio')(sequelize, Sequelize.DataTypes);
// db.ObservacionCliente = require('../models/observacion_cliente')(sequelize, Sequelize.DataTypes);



//module.exports = db;