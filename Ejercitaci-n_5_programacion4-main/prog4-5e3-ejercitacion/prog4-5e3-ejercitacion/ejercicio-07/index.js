const express = require('express');
const app = express();
const PUERTO = 3000;

const usuarios = [
  { id: 1, nombre: 'Valentín Ortega', email: 'valentin@ejemplo.com' },
  { id: 2, nombre: 'Horacio Miron', email: 'horacio@ejemplo.com' },
  { id: 3, nombre: 'Joshua Narvaez', email: 'joshua@ejemplo.com' }
];

app.get('/api/usuarios/:id', (req, res) => {
  const idBuscado = Number(req.params.id);
  const usuario = usuarios.find((u) => u.id === idBuscado);

  if (!usuario) {
    return res.status(404).json({ error: `Usuario con id ${req.params.id} no encontrado` });
  }

  res.json(usuario);
});

app.listen(PUERTO, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PUERTO}`);
});
