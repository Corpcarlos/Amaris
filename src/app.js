const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const Database = require('./database/database');
const policyRoutes = require('./routes/policyRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

class App {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 3000;
    this.db = new Database();
  }

  // Configurar middlewares
  setupMiddlewares() {
    // Seguridad
    this.app.use(helmet());
    
    // CORS
    this.app.use(cors());
    
    // Logging
    this.app.use(morgan('combined'));
    
    // Parse JSON
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true }));
  }

  // Configurar rutas
  setupRoutes() {
    // Ruta de salud
    this.app.get('/health', (req, res) => {
      res.status(200).json({
        success: true,
        message: 'API de Pólizas de Seguros funcionando correctamente',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
      });
    });

    // Rutas de pólizas
    this.app.use('/policies', policyRoutes);

    // Ruta raíz
    this.app.get('/', (req, res) => {
      res.status(200).json({
        success: true,
        message: 'API REST para gestión de pólizas de seguros de salud',
        endpoints: {
          'POST /policies': 'Crear nueva póliza',
          'GET /policies': 'Listar pólizas (con filtros opcionales)',
          'GET /policies/:id': 'Obtener póliza específica',
          'PUT /policies/:id/status': 'Actualizar estado de póliza'
        },
        filters: {
          'GET /policies?estado=activa': 'Filtrar por estado',
          'GET /policies?fechaEmision=2024-01-15': 'Filtrar por fecha'
        }
      });
    });
  }

  // Configurar manejo de errores
  setupErrorHandling() {
    // Manejo de rutas no encontradas
    this.app.use(notFoundHandler);
    
    // Manejo centralizado de errores
    this.app.use(errorHandler);
  }

  // Inicializar aplicación
  async start() {
    try {
      // Inicializar base de datos
      await this.db.init();
      
      // Configurar middlewares
      this.setupMiddlewares();
      
      // Configurar rutas
      this.setupRoutes();
      
      // Configurar manejo de errores
      this.setupErrorHandling();
      
      // Iniciar servidor
      this.app.listen(this.port, () => {
        console.log(`🚀 Servidor ejecutándose en puerto ${this.port}`);
        console.log(`📋 API disponible en: http://localhost:${this.port}`);
        console.log(`🏥 Health check: http://localhost:${this.port}/health`);
        console.log(`📄 Documentación: http://localhost:${this.port}/`);
      });

    } catch (error) {
      console.error('Error al iniciar la aplicación:', error);
      process.exit(1);
    }
  }

  // Cerrar aplicación
  async close() {
    try {
      this.db.close();
      console.log('Aplicación cerrada correctamente');
    } catch (error) {
      console.error('Error al cerrar la aplicación:', error);
    }
  }
}

// Manejo de señales para cierre graceful
process.on('SIGINT', async () => {
  console.log('\n🛑 Recibida señal SIGINT, cerrando aplicación...');
  if (app) {
    await app.close();
  }
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Recibida señal SIGTERM, cerrando aplicación...');
  if (app) {
    await app.close();
  }
  process.exit(0);
});

// Crear e iniciar aplicación
const app = new App();
app.start();

module.exports = app;
