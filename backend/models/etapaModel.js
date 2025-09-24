const pool = require('../config/db');
const { calcularHash } = require('../utils/hasher');

const etapaModel = {
  async getAllEtapas() {
    const result = await pool.query('SELECT id, nombre, descripcion, hash_actual FROM etapas_proceso ORDER BY id');
    return result.rows;
  },

  async getAllHistorial() {
    const result = await pool.query('SELECT * FROM historial_etapas ORDER BY id');
    return result.rows;
  },

  async createEtapa(nombre, descripcion) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Obtener el hash del último registro para encadenar
      const ultimoHistorial = await client.query('SELECT hash_nuevo FROM historial_etapas ORDER BY id DESC LIMIT 1');
      const hashAnterior = ultimoHistorial.rows.length > 0 ? ultimoHistorial.rows[0].hash_nuevo : null;

      // Calcular el hash de la nueva etapa
      const datosEtapa = { nombre, descripcion };
      const hashNuevo = calcularHash(datosEtapa, hashAnterior);

      // Insertar la nueva etapa
      const nuevaEtapaResult = await client.query(
        'INSERT INTO etapas_proceso (nombre, descripcion, hash_actual) VALUES ($1, $2, $3) RETURNING id',
        [nombre, descripcion, hashNuevo]
      );
      const nuevaEtapaId = nuevaEtapaResult.rows[0].id;

      // Registrar el cambio en el historial
      await client.query(
        'INSERT INTO historial_etapas (etapa_id, nombre, descripcion, hash_anterior, hash_nuevo) VALUES ($1, $2, $3, $4, $5)',
        [nuevaEtapaId, nombre, descripcion, hashAnterior, hashNuevo]
      );

      await client.query('COMMIT');
      return { id: nuevaEtapaId, nombre, descripcion, hash_actual: hashNuevo };

    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },
};

module.exports = etapaModel;
