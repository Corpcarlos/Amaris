// Configuración global para las pruebas
const { v4: uuidv4 } = require('uuid');

// Mock de la base de datos para pruebas
jest.mock('../database/database', () => {
  const mockPolicies = [
    {
      id: 'test-id-1',
      rutTitular: '12345678-9',
      fechaEmision: '2024-01-15T10:00:00.000Z',
      planSalud: 'Plan Básico',
      prima: 50000,
      estado: 'emitida'
    },
    {
      id: 'test-id-2',
      rutTitular: '87654321-0',
      fechaEmision: '2024-01-16T10:00:00.000Z',
      planSalud: 'Plan Premium',
      prima: 100000,
      estado: 'activa'
    }
  ];

  return jest.fn().mockImplementation(() => ({
    init: jest.fn().mockResolvedValue(),
    createPolicy: jest.fn().mockImplementation((policy) => {
      return Promise.resolve({ id: policy.id, changes: 1 });
    }),
    getPolicies: jest.fn().mockImplementation((filters = {}) => {
      let filteredPolicies = [...mockPolicies];
      
      if (filters.estado) {
        filteredPolicies = filteredPolicies.filter(p => p.estado === filters.estado);
      }
      
      if (filters.fechaEmision) {
        filteredPolicies = filteredPolicies.filter(p => 
          p.fechaEmision.startsWith(filters.fechaEmision)
        );
      }
      
      return Promise.resolve(filteredPolicies);
    }),
    getPolicyById: jest.fn().mockImplementation((id) => {
      const policy = mockPolicies.find(p => p.id === id);
      return Promise.resolve(policy || null);
    }),
    updatePolicyStatus: jest.fn().mockImplementation((id, estado) => {
      const policy = mockPolicies.find(p => p.id === id);
      if (policy) {
        policy.estado = estado;
        return Promise.resolve({ id, changes: 1 });
      }
      return Promise.resolve({ id, changes: 0 });
    }),
    close: jest.fn()
  }));
});

// Configurar timeout para pruebas
jest.setTimeout(10000);
