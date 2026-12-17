const path = require('path');

const rutaRelativa = './archivos/../reportes/ventas-2026.csv';
const rutaNormalizada = path.normalize(rutaRelativa);
const rutaAbsoluta = path.resolve(__dirname, rutaNormalizada);

console.log("Ruta relativa original:", rutaRelativa);
console.log("Ruta normalizada:", rutaNormalizada);
console.log("Ruta absoluta segura:", rutaAbsoluta);
console.log("Directorio contenedor:", path.dirname(rutaAbsoluta));
console.log("Nombre completo del archivo:", path.basename(rutaAbsoluta));
console.log("Extensión del archivo:", path.extname(rutaAbsoluta));
