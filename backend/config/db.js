const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',      // Tu usuario de PostgreSQL
  host: 'localhost',
  database: 'proceso_negocio_db', // El nombre de tu base de datos
  password: 'admin', // Tu contraseña
  port: 5432,
});

module.exports = pool;