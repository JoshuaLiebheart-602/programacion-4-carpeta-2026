const http = require('http');

const PUERTO = 3000;

const usuarios = [
  { id: 1, nombre: 'Valentín Ortega', rol: 'Backend' },
  { id: 2, nombre: 'Horacio Miron', rol: 'Frontend' },
  { id: 3, nombre: 'Joshua Narvaez', rol: 'Analista' }
];

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Inicio</h1><p>Servidor Node.js activo. Visitá <a href="/api/datos">/api/datos</a> para ver el JSON.</p>');
  } else if (req.url === '/api/datos') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 - Ruta no encontrada');
  }
});

server.listen(PUERTO, () => {
  console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
});
