const express = require('express');
const app = express();
const PUERTO = 3000;

const articulos = [
  { id: 1, nombre: 'Mouse Inalámbrico', categoria: 'perifericos', precio: 25000 },
  { id: 2, nombre: 'Placa de Video RTX 3050', categoria: 'hardware', precio: 450000 },
  { id: 3, nombre: 'Auriculares Gamer', categoria: 'perifericos', precio: 55000 },
  { id: 4, nombre: 'SSD NVMe 1TB', categoria: 'hardware', precio: 110000 }
];

app.get('/api/articulos', (req, res) => {
  const { categoria, precioMax } = req.query;
  let resultado = articulos;

  if (categoria) {
    resultado = resultado.filter(
      (art) => art.categoria.toLowerCase() === categoria.toLowerCase()
    );
  }

  if (precioMax) {
    const max = Number(precioMax);
    if (!Number.isNaN(max)) {
      resultado = resultado.filter((art) => art.precio <= max);
    }
  }

  res.json(resultado);
});

app.listen(PUERTO, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PUERTO}`);
});
