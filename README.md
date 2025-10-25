# API de Pólizas de Salud

Este es un proyecto simple para manejar pólizas de seguros de salud. Permite crear, listar, buscar y cambiar el estado de las pólizas desde una API.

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
3. Usa herramientas como Postman o Insomnia para probar los siguientes endpoints:

### Crear una póliza

- Método: **POST**
- Ruta: `/policies`
- Cuerpo del mensaje (JSON):

```json
{
  "rutTitular": "12345678-9",
  "planSalud": "Plan Básico",
  "prima": 50000
}
