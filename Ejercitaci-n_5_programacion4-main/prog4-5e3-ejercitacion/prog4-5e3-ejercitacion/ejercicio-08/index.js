const express = require('express');
const app = express();
const PUERTO = 3000;

app.use(express.json());

const tareas = [
  { id: 1, titulo: 'Configurar servidor Express', completada: true }
];

app.get('/api/tareas', (req, res) => {
  res.json(tareas);
});

app.post('/api/tareas', (req, res) => {
  const { titulo, completada = false } = req.body ?? {};

  if (!titulo || !titulo.trim()) {
    return res.status(400).json({ error: 'El campo titulo es obligatorio' });
  }

  const nuevaTarea = {
    id: Date.now(),
    titulo: titulo.trim(),
    completada: Boolean(completada)
  };

  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

app.listen(PUERTO, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PUERTO}`);
});
