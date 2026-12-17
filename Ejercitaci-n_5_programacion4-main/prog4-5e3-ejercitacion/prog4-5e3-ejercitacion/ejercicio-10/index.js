const express = require('express');
const app = express();
const PUERTO = 3000;

// Middleware global de registro (Logger)
const loggerMiddleware = (req, res, next) => {
  const fechaHora = new Date().toISOString();
  console.log(`[${fechaHora}] ${req.method} ${req.url}`);
  next();
};

app.use(loggerMiddleware);

app.get('/', (req, res) => {
  res.send('Inicio con middleware logger activo');
});

app.get('/api/estado', (req, res) => {
  res.json({ estado: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PUERTO, () => {
  console.log(`Servidor Express con Logger escuchando en http://localhost:${PUERTO}`);
});
