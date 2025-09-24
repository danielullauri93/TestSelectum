const crypto = require('crypto');

function calcularHash(datos, hashAnterior = '') {
  const str = JSON.stringify(datos) + hashAnterior;
  return crypto.createHash('sha256').update(str).digest('hex');
}

module.exports = { calcularHash };