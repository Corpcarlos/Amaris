const express = require('express');
const PolicyController = require('../controllers/policyController');

const router = express.Router();
const policyController = new PolicyController();

// POST /policies - Crear nueva póliza
router.post('/', (req, res) => {
  policyController.createPolicy(req, res);
});

// GET /policies - Listar todas las pólizas (con filtros opcionales)
router.get('/', (req, res) => {
  policyController.getPolicies(req, res);
});

// GET /policies/:id - Obtener póliza específica
router.get('/:id', (req, res) => {
  policyController.getPolicyById(req, res);
});

// PUT /policies/:id/status - Actualizar estado de póliza
router.put('/:id/status', (req, res) => {
  policyController.updatePolicyStatus(req, res);
});

module.exports = router;
