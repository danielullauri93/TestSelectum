const express = require('express');
const router = express.Router();
const etapasController = require('../controllers/etapasController');

router.get('/etapas', etapasController.getEtapas);
router.get('/historial', etapasController.getHistorial);
router.post('/etapas', etapasController.createEtapa);

module.exports = router;
