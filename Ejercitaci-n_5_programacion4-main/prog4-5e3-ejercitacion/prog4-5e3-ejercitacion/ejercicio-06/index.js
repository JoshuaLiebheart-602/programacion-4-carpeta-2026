const express = require('express');
const app = express();
const PUERTO = 3000;

const productos = [
  { id: 1, nombre: 'Notebook Ryzen 7', precio: 950000 },
  { id: 2, nombre: 'Monitor 24" 144Hz', precio: 320000 },
  { id: 3, nombre: 'Teclado Mecánico 60%', precio: 65000 }
];

app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.listen(PUERTO, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PUERTO}`);
});
