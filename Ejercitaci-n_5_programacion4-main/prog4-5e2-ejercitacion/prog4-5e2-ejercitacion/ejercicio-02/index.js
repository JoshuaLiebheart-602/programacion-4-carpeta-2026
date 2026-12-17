const path = require('path');

const rutaArchivo = path.join('proyectos', 'prog4', 'documentos', 'informe-final.pdf');

console.log("Ruta completa generada:", rutaArchivo);
console.log("Directorio base (dirname):", path.dirname(rutaArchivo));
console.log("Nombre del archivo (basename):", path.basename(rutaArchivo));
console.log("Extensión del archivo (extname):", path.extname(rutaArchivo));
