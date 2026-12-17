const http = require('http');

const PUERTO = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('¡Servidor HTTP funcionando con éxito!');
});

server.listen(PUERTO, () => {
  console.log(`Servidor HTTP escuchando en http://localhost:${PUERTO}`);
});
