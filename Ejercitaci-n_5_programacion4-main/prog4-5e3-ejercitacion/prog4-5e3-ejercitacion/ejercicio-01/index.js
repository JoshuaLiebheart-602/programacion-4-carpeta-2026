const http = require('http');

const PUERTO = 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bienvenido al servidor HTTP nativo de Node.js');
  } else if (req.url === '/servicios') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Listado de servicios:\n- Desarrollo Web\n- APIs REST\n- Base de Datos');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Error 404: La ruta solicitada no existe en este servidor.');
  }
});

server.listen(PUERTO, () => {
  console.log(`Servidor HTTP ejecutándose en http://localhost:${PUERTO}`);
});
