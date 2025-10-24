# API REST - Gestión de Pólizas de Seguros de Salud

Una API REST sencilla para gestionar pólizas de seguros de salud, implementada con Node.js, Express y SQLite.

## 🚀 Características

- **API RESTful** completa con endpoints estándar
- **Validaciones robustas** de datos de entrada
- **Manejo de errores** centralizado
- **Base de datos SQLite** para persistencia
- **Logging** con Morgan
- **Seguridad** con Helmet
- **CORS** habilitado
- **Pruebas unitarias** con Jest
- **Documentación** completa

## 📋 Endpoints Disponibles

### Crear Póliza
```http
POST /policies
Content-Type: application/json

{
  "rutTitular": "12345678-9",
  "planSalud": "Plan Básico",
  "prima": 50000,
  "estado": "emitida" // opcional, por defecto "emitida"
}
```

### Listar Pólizas
```http
GET /policies
GET /policies?estado=activa
GET /policies?fechaEmision=2024-01-15
```

### Obtener Póliza Específica
```http
GET /policies/:id
```

### Actualizar Estado de Póliza
```http
PUT /policies/:id/status
Content-Type: application/json

{
  "estado": "activa"
}
```

### Health Check
```http
GET /health
```

## 🛠 Instalación y Configuración

### Prerrequisitos
- Node.js >= 16.0.0
- npm o yarn

### Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd insurance-policies-api
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar la aplicación**
```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

4. **Ejecutar pruebas**
```bash
npm test
```

## 📊 Modelo de Datos

### Policy
```json
{
  "id": "uuid",
  "rutTitular": "string",
  "fechaEmision": "ISODate",
  "planSalud": "string",
  "prima": "number",
  "estado": "emitida" | "activa" | "anulada"
}
```

### Estados Válidos y Transiciones
- **emitida** → **activa** ✅
- **emitida** → **anulada** ✅
- **activa** → **anulada** ✅
- **anulada** → (no se puede cambiar) ❌

## 🔧 Configuración

### Variables de Entorno
```bash
PORT=3000                    # Puerto del servidor (por defecto: 3000)
NODE_ENV=development         # Entorno de ejecución
```

### Base de Datos
- **SQLite** se crea automáticamente en `database.sqlite`
- **Tabla policies** se crea automáticamente al iniciar
- **Índices** automáticos en campos clave

## 📝 Ejemplos de Uso

### Crear una nueva póliza
```bash
curl -X POST http://localhost:3000/policies \
  -H "Content-Type: application/json" \
  -d '{
    "rutTitular": "12345678-9",
    "planSalud": "Plan Premium",
    "prima": 100000
  }'
```

### Listar todas las pólizas
```bash
curl http://localhost:3000/policies
```

### Filtrar pólizas por estado
```bash
curl "http://localhost:3000/policies?estado=activa"
```

### Actualizar estado de póliza
```bash
curl -X PUT http://localhost:3000/policies/{id}/status \
  -H "Content-Type: application/json" \
  -d '{"estado": "activa"}'
```

## 🧪 Pruebas

### Ejecutar todas las pruebas
```bash
npm test
```

### Ejecutar pruebas con cobertura
```bash
npm test -- --coverage
```

### Estructura de pruebas
```
src/__tests__/
├── setup.js                    # Configuración global
├── models/
│   └── Policy.test.js          # Pruebas del modelo
└── controllers/
    └── policyController.test.js # Pruebas de controladores
```

## 📚 Respuestas de la API

### Respuesta Exitosa
```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": { ... }
}
```

### Respuesta de Error
```json
{
  "success": false,
  "message": "Descripción del error",
  "error": "Detalles técnicos"
}
```

### Códigos HTTP Utilizados
- **200** - OK (operación exitosa)
- **201** - Created (póliza creada)
- **400** - Bad Request (datos inválidos)
- **404** - Not Found (póliza no encontrada)
- **500** - Internal Server Error (error del servidor)

## 🏗 Arquitectura del Proyecto

```
src/
├── app.js                      # Aplicación principal
├── models/
│   └── Policy.js              # Modelo de datos
├── controllers/
│   └── policyController.js    # Lógica de negocio
├── routes/
│   └── policyRoutes.js        # Definición de rutas
├── database/
│   └── database.js            # Conexión y operaciones DB
├── middleware/
│   └── errorHandler.js        # Manejo de errores
└── __tests__/                 # Pruebas unitarias
```

## 🔒 Seguridad

- **Helmet** para headers de seguridad
- **CORS** configurado para desarrollo
- **Validación** de entrada en todos los endpoints
- **Sanitización** de datos de entrada
- **Manejo seguro** de errores

## 📈 Logging

- **Morgan** para logging de requests HTTP
- **Console** para logs de aplicación
- **Timestamps** automáticos
- **Niveles** de log apropiados

## 🚀 Despliegue

### Variables de Entorno para Producción
```bash
NODE_ENV=production
PORT=3000
```

### Comandos de Despliegue
```bash
# Instalar dependencias de producción
npm install --production

# Iniciar aplicación
npm start
```

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama para feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🆘 Soporte

Para soporte técnico o preguntas:
- Crear un issue en GitHub
- Revisar la documentación de la API
- Verificar logs de la aplicación

## 🔄 Changelog

### v1.0.0
- ✅ Implementación inicial de la API
- ✅ Endpoints REST completos
- ✅ Validaciones y manejo de errores
- ✅ Base de datos SQLite
- ✅ Pruebas unitarias
- ✅ Documentación completa

---

**Desarrollado con ❤️ usando Node.js, Express y SQLite**
