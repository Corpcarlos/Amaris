const { v4: uuidv4 } = require('uuid');

class Policy {
  constructor(data) {
    this.id = data.id || uuidv4();
    this.rutTitular = data.rutTitular;
    this.fechaEmision = data.fechaEmision || new Date().toISOString();
    this.planSalud = data.planSalud;
    this.prima = data.prima;
    this.estado = data.estado || 'emitida';
  }

  // Validar datos de entrada
  static validate(data) {
    const errors = [];

    if (!data.rutTitular || typeof data.rutTitular !== 'string') {
      errors.push('rutTitular es requerido y debe ser string');
    }

    if (!data.planSalud || typeof data.planSalud !== 'string') {
      errors.push('planSalud es requerido y debe ser string');
    }

    if (typeof data.prima !== 'number' || data.prima <= 0) {
      errors.push('prima es requerida y debe ser un número positivo');
    }

    if (data.estado && !['emitida', 'activa', 'anulada'].includes(data.estado)) {
      errors.push('estado debe ser: emitida, activa o anulada');
    }

    return errors;
  }

  // Validar transición de estado
  static validateStateTransition(currentState, newState) {
    const validTransitions = {
      'emitida': ['activa', 'anulada'],
      'activa': ['anulada'],
      'anulada': [] // No se puede cambiar desde anulada
    };

    return validTransitions[currentState]?.includes(newState) || false;
  }

  // Convertir a objeto plano
  toJSON() {
    return {
      id: this.id,
      rutTitular: this.rutTitular,
      fechaEmision: this.fechaEmision,
      planSalud: this.planSalud,
      prima: this.prima,
      estado: this.estado
    };
  }
}

module.exports = Policy;
