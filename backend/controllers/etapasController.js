const etapaModel = require('../models/etapaModel');

const etapasController = {
  async getEtapas(req, res, next) {
    try {
      const etapas = await etapaModel.getAllEtapas();
      res.json(etapas);
    } catch (err) {
      next(err);
    }
  },

  async getHistorial(req, res, next) {
    try {
      const historial = await etapaModel.getAllHistorial();
      res.json(historial);
    } catch (err) {
      next(err);
    }
  },

  async createEtapa(req, res, next) {
    const { nombre, descripcion } = req.body;

    if (!nombre) {
      return res.status(400).json({ error: 'El nombre de la etapa es obligatorio.' });
    }

    try {
      const nuevaEtapa = await etapaModel.createEtapa(nombre, descripcion);
      res.status(201).json(nuevaEtapa);
    } catch (err) {
      next(err);
    }
  },
};

module.exports = etapasController;
