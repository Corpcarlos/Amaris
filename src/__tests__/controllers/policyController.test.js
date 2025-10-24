const request = require('supertest');
const express = require('express');
const PolicyController = require('../../controllers/policyController');
const policyRoutes = require('../../routes/policyRoutes');

// Crear aplicación de prueba
const app = express();
app.use(express.json());
app.use('/policies', policyRoutes);

describe('PolicyController', () => {
  describe('POST /policies', () => {
    test('debe crear una póliza con datos válidos', async () => {
      const policyData = {
        rutTitular: '12345678-9',
        planSalud: 'Plan Básico',
        prima: 50000
      };

      const response = await request(app)
        .post('/policies')
        .send(policyData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Póliza creada exitosamente');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.rutTitular).toBe(policyData.rutTitular);
      expect(response.body.data.planSalud).toBe(policyData.planSalud);
      expect(response.body.data.prima).toBe(policyData.prima);
      expect(response.body.data.estado).toBe('emitida');
    });

    test('debe rechazar datos inválidos', async () => {
      const invalidData = {
        rutTitular: '',
        planSalud: '',
        prima: -100
      };

      const response = await request(app)
        .post('/policies')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Datos de entrada inválidos');
      expect(response.body.errors).toBeDefined();
    });
  });

  describe('GET /policies', () => {
    test('debe obtener todas las pólizas', async () => {
      const response = await request(app)
        .get('/policies')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Pólizas obtenidas exitosamente');
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.count).toBeDefined();
    });

    test('debe filtrar pólizas por estado', async () => {
      const response = await request(app)
        .get('/policies?estado=activa')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
    });

    test('debe filtrar pólizas por fecha de emisión', async () => {
      const response = await request(app)
        .get('/policies?fechaEmision=2024-01-15')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
    });
  });

  describe('GET /policies/:id', () => {
    test('debe obtener una póliza específica', async () => {
      const response = await request(app)
        .get('/policies/test-id-1')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Póliza obtenida exitosamente');
      expect(response.body.data).toHaveProperty('id', 'test-id-1');
    });

    test('debe retornar 404 para póliza inexistente', async () => {
      const response = await request(app)
        .get('/policies/non-existent-id')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Póliza no encontrada');
    });
  });

  describe('PUT /policies/:id/status', () => {
    test('debe actualizar estado de póliza válidamente', async () => {
      const response = await request(app)
        .put('/policies/test-id-1/status')
        .send({ estado: 'activa' })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Estado de póliza actualizado exitosamente');
      expect(response.body.data.estado).toBe('activa');
    });

    test('debe rechazar transición de estado inválida', async () => {
      const response = await request(app)
        .put('/policies/test-id-2/status')
        .send({ estado: 'emitida' })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Transición de estado inválida');
    });

    test('debe rechazar estado inválido', async () => {
      const response = await request(app)
        .put('/policies/test-id-1/status')
        .send({ estado: 'invalid' })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Estado inválido');
    });

    test('debe retornar 404 para póliza inexistente', async () => {
      const response = await request(app)
        .put('/policies/non-existent-id/status')
        .send({ estado: 'activa' })
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Póliza no encontrada');
    });
  });
});
