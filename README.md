# API de Pólizas de Salud


Permite crear, listar, buscar y cambiar el estado de las pólizas.

---

## ¿Qué puedes hacer con esta API?

- Crear una póliza nueva  
- Ver todas las pólizas guardadas  
- Buscar una póliza por su ID  
- Cambiar el estado de una póliza (por ejemplo: de "emitida" a "activa")

---

## Cómo usarlo

1. Instala las dependencias del proyecto con Node.js  
2. Ejecuta el servidor con el comando `npm start`  
3. Usa Postman, Insomnia o el navegador para probar los endpoints

---

### Crear una póliza

- **Método:** POST  
- **Ruta:** `/policies`  
- **Cuerpo del mensaje (JSON):**

```json
{
  "rutTitular": "12345678-9",
  "planSalud": "Plan Básico",
  "prima": 50000
}
```

---

### Ver todas las pólizas

- **Método:** GET  
- **Ruta:** `/policies`  

También puedes filtrar:  
- Por estado: `/policies?estado=activa`  
- Por fecha: `/policies?fechaEmision=2024-01-01`

---

### Buscar póliza por ID

- **Método:** GET  
- **Ruta:** `/policies/{id}`

---

### Cambiar estado de una póliza

- **Método:** PUT  
- **Ruta:** `/policies/{id}/status`  
- **Cuerpo del mensaje:**

```json
{
  "estado": "activa"
}
```

---

### Verificar si la API está activa

- **Método:** GET  
- **Ruta:** `/health`

---

## Datos útiles

- La base de datos se guarda automáticamente en un archivo llamado `database.sqlite`  
- No hay que configurar nada adicional  
- Puedes correr pruebas con `npm test` (opcional)

---

**Desarrollado con Node.js, Express y SQLite.**
