const express = require('express');
const cors = require('cors');
const rolRoutes = require('./modules/plataforma_interna/rol/rol.routes');
const usuarioRoutes = require('./modules/plataforma_interna/usuario/usuario.routes');
const login = require('./modules/plataforma_interna/login/login.routes');
const entidad = require('./modules/plataforma_interna/entidad/entidad.routes');
const miembro = require('./modules/plataforma_interna/miembro/miembro.routes');

//Miembros
const login_miembro = require('./modules/plataforma_miembro/login-miembro/login.routes');

const db = require('./models');

const app = express();

app.use(cors());
app.use(express.json());

// Prefijo global
app.use(process.env.PREFIJO+'/plataforma_interna/rol', rolRoutes);
app.use(process.env.PREFIJO+'/plataforma_interna/usuario', usuarioRoutes);
app.use(process.env.PREFIJO+'/plataforma_interna/login', login);
app.use(process.env.PREFIJO+'/plataforma_interna/entidad', entidad);
app.use(process.env.PREFIJO+'/plataforma_interna/miembro', miembro);

//Plataforma Miembro
app.use(process.env.PREFIJO+'/plataforma_miembro/login_miembro', login_miembro);



app.get(process.env.PREFIJO, (req, res) => {
  res.send('API funcionando 🚀');
});

// Iniciar conexión a DB
db.sequelize.sync({ alter: true });

module.exports = app;