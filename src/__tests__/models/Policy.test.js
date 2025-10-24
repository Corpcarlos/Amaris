const Policy = require('../../models/Policy');

describe('Policy Model', () => {
  describe('Constructor', () => {
    test('debe crear una póliza con datos válidos', () => {
      const data = {
        rutTitular: '12345678-9',
        planSalud: 'Plan Básico',
        prima: 50000
      };

      const policy = new Policy(data);

      expect(policy.rutTitular).toBe(data.rutTitular);
      expect(policy.planSalud).toBe(data.planSalud);
      expect(policy.prima).toBe(data.prima);
      expect(policy.estado).toBe('emitida');
      expect(policy.id).toBeDefined();
      expect(policy.fechaEmision).toBeDefined();
    });

    test('debe usar ID y fecha proporcionados si están disponibles', () => {
      const data = {
        id: 'custom-id',
        rutTitular: '12345678-9',
        planSalud: 'Plan Básico',
        prima: 50000,
        fechaEmision: '2024-01-15T10:00:00.000Z',
        estado: 'activa'
      };

      const policy = new Policy(data);

      expect(policy.id).toBe(data.id);
      expect(policy.fechaEmision).toBe(data.fechaEmision);
      expect(policy.estado).toBe(data.estado);
    });
  });

  describe('validate', () => {
    test('debe validar datos correctos sin errores', () => {
      const data = {
        rutTitular: '12345678-9',
        planSalud: 'Plan Básico',
        prima: 50000
      };

      const errors = Policy.validate(data);
      expect(errors).toHaveLength(0);
    });

    test('debe retornar errores para datos inválidos', () => {
      const data = {
        rutTitular: '',
        planSalud: '',
        prima: -100,
        estado: 'invalid'
      };

      const errors = Policy.validate(data);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors).toContain('rutTitular es requerido y debe ser string');
      expect(errors).toContain('planSalud es requerido y debe ser string');
      expect(errors).toContain('prima es requerida y debe ser un número positivo');
      expect(errors).toContain('estado debe ser: emitida, activa o anulada');
    });

    test('debe validar estados correctos', () => {
      const validStates = ['emitida', 'activa', 'anulada'];
      
      validStates.forEach(state => {
        const data = {
          rutTitular: '12345678-9',
          planSalud: 'Plan Básico',
          prima: 50000,
          estado: state
        };

        const errors = Policy.validate(data);
        expect(errors).toHaveLength(0);
      });
    });
  });

  describe('validateStateTransition', () => {
    test('debe permitir transiciones válidas', () => {
      expect(Policy.validateStateTransition('emitida', 'activa')).toBe(true);
      expect(Policy.validateStateTransition('emitida', 'anulada')).toBe(true);
      expect(Policy.validateStateTransition('activa', 'anulada')).toBe(true);
    });

    test('debe rechazar transiciones inválidas', () => {
      expect(Policy.validateStateTransition('activa', 'emitida')).toBe(false);
      expect(Policy.validateStateTransition('anulada', 'activa')).toBe(false);
      expect(Policy.validateStateTransition('anulada', 'emitida')).toBe(false);
    });
  });

  describe('toJSON', () => {
    test('debe retornar objeto JSON válido', () => {
      const data = {
        rutTitular: '12345678-9',
        planSalud: 'Plan Básico',
        prima: 50000
      };

      const policy = new Policy(data);
      const json = policy.toJSON();

      expect(json).toHaveProperty('id');
      expect(json).toHaveProperty('rutTitular', data.rutTitular);
      expect(json).toHaveProperty('planSalud', data.planSalud);
      expect(json).toHaveProperty('prima', data.prima);
      expect(json).toHaveProperty('estado', 'emitida');
      expect(json).toHaveProperty('fechaEmision');
    });
  });
});
