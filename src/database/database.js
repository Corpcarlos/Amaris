const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class Database {
  constructor() {
    this.db = null;
  }

  // Inicializar conexión a la base de datos
  async init() {
    return new Promise((resolve, reject) => {
      const dbPath = path.join(__dirname, '..', '..', 'database.sqlite');
      this.db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
          console.error('Error al conectar con la base de datos:', err.message);
          reject(err);
        } else {
          console.log('Conectado a la base de datos SQLite');
          this.createTables().then(resolve).catch(reject);
        }
      });
    });
  }

  // Crear tablas si no existen
  async createTables() {
    return new Promise((resolve, reject) => {
      const createTableSQL = `
        CREATE TABLE IF NOT EXISTS policies (
          id TEXT PRIMARY KEY,
          rutTitular TEXT NOT NULL,
          fechaEmision TEXT NOT NULL,
          planSalud TEXT NOT NULL,
          prima REAL NOT NULL,
          estado TEXT NOT NULL CHECK(estado IN ('emitida', 'activa', 'anulada')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `;

      this.db.run(createTableSQL, (err) => {
        if (err) {
          console.error('Error al crear tabla policies:', err.message);
          reject(err);
        } else {
          console.log('Tabla policies creada/verificada correctamente');
          resolve();
        }
      });
    });
  }

  // Insertar nueva póliza
  async createPolicy(policy) {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO policies (id, rutTitular, fechaEmision, planSalud, prima, estado)
        VALUES (?, ?, ?, ?, ?, ?)
      `;
      
      this.db.run(sql, [
        policy.id,
        policy.rutTitular,
        policy.fechaEmision,
        policy.planSalud,
        policy.prima,
        policy.estado
      ], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: policy.id, changes: this.changes });
        }
      });
    });
  }

  // Obtener todas las pólizas con filtros opcionales
  async getPolicies(filters = {}) {
    return new Promise((resolve, reject) => {
      let sql = 'SELECT * FROM policies WHERE 1=1';
      const params = [];

      if (filters.estado) {
        sql += ' AND estado = ?';
        params.push(filters.estado);
      }

      if (filters.fechaEmision) {
        sql += ' AND DATE(fechaEmision) = DATE(?)';
        params.push(filters.fechaEmision);
      }

      sql += ' ORDER BY created_at DESC';

      this.db.all(sql, params, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  // Obtener póliza por ID
  async getPolicyById(id) {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM policies WHERE id = ?';
      
      this.db.get(sql, [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  // Actualizar estado de póliza
  async updatePolicyStatus(id, newEstado) {
    return new Promise((resolve, reject) => {
      const sql = `
        UPDATE policies 
        SET estado = ?, updated_at = CURRENT_TIMESTAMP 
        WHERE id = ?
      `;
      
      this.db.run(sql, [newEstado, id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id, changes: this.changes });
        }
      });
    });
  }

  // Cerrar conexión
  close() {
    if (this.db) {
      this.db.close((err) => {
        if (err) {
          console.error('Error al cerrar la base de datos:', err.message);
        } else {
          console.log('Conexión a la base de datos cerrada');
        }
      });
    }
  }
}

module.exports = Database;
