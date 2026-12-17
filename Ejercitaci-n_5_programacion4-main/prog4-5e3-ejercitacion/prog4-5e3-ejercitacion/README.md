# Programación IV — Ejercitación 5.E.3 (Node.js Avanzado y Express.js)

**Alumno:** Valentín Ortega  
**Cátedra:** Programación IV — Universidad Champagnat

## Requisitos previos
- **Node.js** v18 o superior.
- En los ejercicios con Express (del 6 al 10), ejecutar `npm install` dentro de cada carpeta antes de levantar el servidor.

## Contenido del repositorio
- **ejercicio-01:** Servidor HTTP nativo con manejo de rutas (`/`, `/servicios` y `404`).
- **ejercicio-02:** Lectura síncrona (`fs.readFileSync`) vs asíncrona (`fs.readFile`) demostrando el modelo no bloqueante.
- **ejercicio-03:** Módulo personalizado `estadisticas.js` (promedio, máximo, mínimo) importado en `app.js`.
- **ejercicio-04:** Análisis y normalización de rutas multiplataforma con el módulo nativo `path`.
- **ejercicio-05:** Proyecto NPM con `package.json` y scripts personalizados (`npm start` y `npm run bienvenida`).
- **ejercicio-06:** Servidor Express básico con endpoint `GET /api/productos` devolviendo JSON.
- **ejercicio-07:** Parámetros dinámicos de ruta (`GET /api/usuarios/:id`) con búsqueda `.find()` y manejo de `404`.
- **ejercicio-08:** Recepción de datos mediante `POST /api/tareas` con `express.json()` y estado `201 Created`.
- **ejercicio-09:** Filtrado mediante parámetros de consulta (`GET /api/articulos?categoria=...&precioMax=...`).
- **ejercicio-10:** Middleware global personalizado (Logger) registrando fecha, método HTTP y URL antes de `next()`.
