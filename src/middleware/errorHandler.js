// Middleware para manejo centralizado de errores
const errorHandler = (err, req, res, next) => {
  console.error('Error capturado:', err);

  // Error de validación de JSON
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'JSON inválido en el cuerpo de la petición',
      error: 'Invalid JSON format'
    });
  }

  // Error de base de datos
  if (err.code && err.code.startsWith('SQLITE_')) {
    return res.status(500).json({
      success: false,
      message: 'Error de base de datos',
      error: 'Database error'
    });
  }

  // Error genérico
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
};

// Middleware para rutas no encontradas
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint no encontrado',
    error: `Ruta ${req.method} ${req.path} no existe`
  });
};

module.exports = {
  errorHandler,
  notFoundHandler
};
