const Policy = require('../models/Policy');
const Database = require('../database/database');

class PolicyController {
  constructor() {
    this.db = new Database();
  }

  // POST /policies - Crear nueva póliza
  async createPolicy(req, res) {
    try {
      const { rutTitular, planSalud, prima, estado } = req.body;

      // Validar datos de entrada
      const validationErrors = Policy.validate(req.body);
      if (validationErrors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Datos de entrada inválidos',
          errors: validationErrors
        });
      }

      // Crear nueva póliza
      const policy = new Policy({
        rutTitular,
        planSalud,
        prima,
        estado
      });

      // Guardar en base de datos
      await this.db.createPolicy(policy);

      res.status(201).json({
        success: true,
        message: 'Póliza creada exitosamente',
        data: policy.toJSON()
      });

    } catch (error) {
      console.error('Error al crear póliza:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: error.message
      });
    }
  }

  // GET /policies - Listar pólizas con filtros opcionales
  async getPolicies(req, res) {
    try {
      const { estado, fechaEmision } = req.query;
      const filters = {};

      if (estado) {
        filters.estado = estado;
      }

      if (fechaEmision) {
        filters.fechaEmision = fechaEmision;
      }

      const policies = await this.db.getPolicies(filters);

      res.status(200).json({
        success: true,
        message: 'Pólizas obtenidas exitosamente',
        data: policies,
        count: policies.length
      });

    } catch (error) {
      console.error('Error al obtener pólizas:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: error.message
      });
    }
  }

  // GET /policies/:id - Obtener póliza específica
  async getPolicyById(req, res) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'ID de póliza es requerido'
        });
      }

      const policy = await this.db.getPolicyById(id);

      if (!policy) {
        return res.status(404).json({
          success: false,
          message: 'Póliza no encontrada'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Póliza obtenida exitosamente',
        data: policy
      });

    } catch (error) {
      console.error('Error al obtener póliza:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: error.message
      });
    }
  }

  // PUT /policies/:id/status - Actualizar estado de póliza
  async updatePolicyStatus(req, res) {
    try {
      const { id } = req.params;
      const { estado } = req.body;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'ID de póliza es requerido'
        });
      }

      if (!estado) {
        return res.status(400).json({
          success: false,
          message: 'Nuevo estado es requerido'
        });
      }

      // Validar que el estado sea válido
      if (!['emitida', 'activa', 'anulada'].includes(estado)) {
        return res.status(400).json({
          success: false,
          message: 'Estado inválido. Debe ser: emitida, activa o anulada'
        });
      }

      // Obtener póliza actual para validar transición
      const currentPolicy = await this.db.getPolicyById(id);
      if (!currentPolicy) {
        return res.status(404).json({
          success: false,
          message: 'Póliza no encontrada'
        });
      }

      // Validar transición de estado
      if (!Policy.validateStateTransition(currentPolicy.estado, estado)) {
        return res.status(400).json({
          success: false,
          message: `Transición de estado inválida. No se puede cambiar de '${currentPolicy.estado}' a '${estado}'`
        });
      }

      // Actualizar estado
      await this.db.updatePolicyStatus(id, estado);

      // Obtener póliza actualizada
      const updatedPolicy = await this.db.getPolicyById(id);

      res.status(200).json({
        success: true,
        message: 'Estado de póliza actualizado exitosamente',
        data: updatedPolicy
      });

    } catch (error) {
      console.error('Error al actualizar estado de póliza:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: error.message
      });
    }
  }
}

module.exports = PolicyController;
